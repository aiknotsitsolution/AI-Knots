import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { selectTheme } from "../../store/selectors";

const VERTEX_SHADER_SOURCE = `#version 300 es
in vec2 aPosition;
out vec2 vUv;

void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SOURCE = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform sampler2D uPatternTex;
uniform vec2 uResolution;
uniform vec2 uTrail[10];
uniform float uIntensity;
uniform float uIsDark;
uniform vec3 uGlowColor;

void main() {
  // Convert WebGL UV (bottom-left origin) to CSS pixels (top-left origin)
  vec2 p = vec2(vUv.x * uResolution.x, (1.0 - vUv.y) * uResolution.y);

  // Evaluate compact bright head ("nuk") + crisp pointed comet tail ("puchh") along 9 segments
  float maxH = 0.0;
  float maxGlow = 0.0;
  vec2 bestGrad = vec2(0.0);
  vec2 bestDelta = vec2(0.0);
  vec2 headPos = uTrail[0];

  for (int i = 0; i < 9; i++) {
    vec2 a = uTrail[i];
    vec2 b = uTrail[i + 1];
    vec2 ab = b - a;
    float abLen2 = dot(ab, ab);
    float segT = abLen2 > 0.0001 ? clamp(dot(p - a, ab) / abLen2, 0.0, 1.0) : 0.0;
    vec2 closest = a + ab * segT;
    vec2 delta = p - closest;
    float dist2 = dot(delta, delta);

    float u = (float(i) + segT) / 9.0;
    float taper = pow(max(0.0, 1.0 - u * 0.94), 1.3);

    // Compact head tapering cleanly to a sharp tail tip
    float sDome = mix(35.0, 5.0, u);
    float gDome = exp(-dist2 / (2.0 * sDome * sDome));
    float segH = gDome * taper * uIntensity;

    if (segH > maxH) {
      maxH = segH;
      bestDelta = delta;
      float dhdrOverR = -(gDome / (sDome * sDome)) * taper * uIntensity;
      bestGrad = dhdrOverR * delta;
    }

    float sGlow = mix(54.0, 6.0, u);
    float segGlow = exp(-dist2 / (2.0 * sGlow * sGlow)) * taper * uIntensity;
    if (segGlow > maxGlow) {
      maxGlow = segGlow;
    }
  }

  float h = maxH;
  vec3 normal = normalize(vec3(-bestGrad.x * 42.0, -bestGrad.y * 42.0, 1.0));

  // Stronger 3D convex bulge displacement on the raised wall surface
  vec2 samplePos = p - bestDelta * (0.135 * h);
  vec4 tex = texture(uPatternTex, samplePos / vec2(84.0, 88.0));
  float mortarMask = tex.a;
  vec3 mortarBaseRgb = mortarMask > 0.004 ? tex.rgb / mortarMask : vec3(0.28, 0.35, 1.0);

  // Wall base colors
  vec3 wallLight = vec3(248.0 / 255.0, 249.0 / 255.0, 250.0 / 255.0);
  vec3 wallDark = vec3(13.0 / 255.0, 22.0 / 255.0, 26.0 / 255.0);
  vec3 wallColor = mix(wallLight, wallDark, uIsDark);

  // Dynamic color-cycling radial glow + luminous comet head/tail
  vec3 activeGlow = uGlowColor;
  vec3 luminousCore = mix(activeGlow, vec3(1.0), mix(0.26, 0.36, uIsDark));

  float glowAura = maxGlow;
  float coreBoost = pow(clamp(glowAura, 0.0, 1.0), 1.65);
  vec3 glowTint = mix(activeGlow, luminousCore, 0.52 * coreBoost);
  float glowMix = mix(0.60, 0.52, uIsDark);
  wallColor = mix(wallColor, glowTint, clamp(glowAura * glowMix, 0.0, glowMix));

  // Pronounced 3D directional lighting & brick elevation relief
  vec3 lightDir = normalize(vec3(-0.40, -0.82, 0.41));
  float slopeDelta = dot(normal, lightDir) - lightDir.z;

  float upperLight = smoothstep(0.0, 0.24, slopeDelta);
  float lowerSlopeShadow = smoothstep(0.0, 0.24, -slopeDelta);

  // Deeper cast shadow on the lower-right side so the raised bricks pop out of the wall
  vec2 shadowDelta = p - (headPos + vec2(6.0, 11.0));
  const float sShadow = 44.0;
  float castField = exp(-dot(shadowDelta, shadowDelta) / (2.0 * sShadow * sShadow)) * uIntensity;
  float oppositeSideWeight = smoothstep(-11.0, 40.0, shadowDelta.y * 0.88 + shadowDelta.x * 0.42);
  float shadowStrength = lowerSlopeShadow * 0.13 + castField * oppositeSideWeight * 0.14;

  vec3 shadowColor = mix(vec3(15.0 / 255.0, 23.0 / 255.0, 42.0 / 255.0), activeGlow, 0.42);
  wallColor = mix(wallColor, shadowColor, clamp(shadowStrength, 0.0, 0.26));
  wallColor += mix(vec3(0.095), luminousCore * 0.14, 0.35) * upperLight;

  // Crisp brick mortar depth & colored backlight seepage along the raised head & tail
  float mortarOpacity = 0.05 + 0.32 * h;
  vec3 mortarColor = mix(mortarBaseRgb, activeGlow, 0.88 * clamp(h * 1.5, 0.0, 1.0));
  wallColor = mix(wallColor, mortarColor, clamp(mortarOpacity * mortarMask, 0.0, 0.52));

  outColor = vec4(clamp(wallColor, 0.0, 1.0), 1.0);
}
`;

const GLOW_PALETTE_LIGHT = [
  [11, 148, 136],  // Vibrant Teal
  [104, 82, 245],  // Electric Indigo
  [217, 119, 6],   // Amber Gold
  [225, 29, 72],   // Coral Crimson
  [2, 132, 199],   // Ocean Cyan
];

const GLOW_PALETTE_DARK = [
  [20, 184, 166],  // Luminous Teal
  [129, 140, 248], // Soft Indigo
  [245, 158, 11],  // Bright Gold
  [251, 113, 133], // Warm Rose
  [56, 189, 248],  // Bright Cyan
];

function getInterpolatedGlowColor(timeMs, dark) {
  const palette = dark ? GLOW_PALETTE_DARK : GLOW_PALETTE_LIGHT;
  const holdAndSlideSeconds = 3.2;
  const totalCycle = palette.length * holdAndSlideSeconds;
  const elapsed = ((timeMs * 0.001) % totalCycle + totalCycle) % totalCycle;
  const idx = Math.floor(elapsed / holdAndSlideSeconds);
  const nextIdx = (idx + 1) % palette.length;
  const localT = (elapsed - idx * holdAndSlideSeconds) / holdAndSlideSeconds;

  // Hold color cleanly for the first 60% of each interval, then glide smoothly over 40%
  const blendRaw = Math.max(0, Math.min(1, (localT - 0.6) / 0.4));
  const blend = blendRaw * blendRaw * (3 - 2 * blendRaw);

  const a = palette[idx];
  const b = palette[nextIdx];
  return [
    a[0] + (b[0] - a[0]) * blend,
    a[1] + (b[1] - a[1]) * blend,
    a[2] + (b[2] - a[2]) * blend,
  ];
}

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(gl) {
  const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
  const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
  if (!vert || !frag) {
    if (vert) gl.deleteShader(vert);
    if (frag) gl.deleteShader(frag);
    return null;
  }

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vert);
  gl.attachShader(program, frag);
  gl.linkProgram(program);
  gl.deleteShader(vert);
  gl.deleteShader(frag);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

export default function HeroPattern({ interactive = false, containerRef = null }) {
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const [useCssFallback, setUseCssFallback] = useState(false);
  const isDark = useSelector(selectTheme) === "dark";
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  useEffect(() => {
    if (!interactive) return undefined;

    const wrapper = wrapperRef.current;
    const host = containerRef?.current || wrapper?.parentElement;
    if (!wrapper || !host) return undefined;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");

    const isEffectAllowed = () =>
      !reducedMotionQuery.matches &&
      !(coarsePointerQuery.matches && window.innerWidth < 1024) &&
      window.innerWidth >= 768;

    const canvas = canvasRef.current;
    let gl = null;
    let program = null;
    let quadBuffer = null;
    let patternTex = null;
    let textureReady = false;
    let uniforms = null;
    let width = wrapper.clientWidth || 1280;
    let height = wrapper.clientHeight || 640;

    if (canvas) {
      gl = canvas.getContext("webgl2", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
      });
    }

    let cssFallbackActive = false;

    if (gl) {
      program = createProgram(gl);
      if (program) {
        quadBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
          gl.STATIC_DRAW
        );

        const posLoc = gl.getAttribLocation(program, "aPosition");
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        uniforms = {
          patternTex: gl.getUniformLocation(program, "uPatternTex"),
          resolution: gl.getUniformLocation(program, "uResolution"),
          trail: gl.getUniformLocation(program, "uTrail"),
          intensity: gl.getUniformLocation(program, "uIntensity"),
          isDark: gl.getUniformLocation(program, "uIsDark"),
          glowColor: gl.getUniformLocation(program, "uGlowColor"),
        };

        patternTex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, patternTex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

        const patternImg = new Image();
        patternImg.onload = () => {
          if (!gl || !patternTex) return;
          gl.bindTexture(gl.TEXTURE_2D, patternTex);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
          gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            patternImg
          );
          textureReady = true;
        };
        patternImg.src = "/hero-pattern.png";
      } else {
        gl = null;
      }
    }

    if (!gl) {
      cssFallbackActive = true;
      setUseCssFallback(true);
    }

    const TRAIL_COUNT = 10;
    const state = {
      targetX: width * 0.5,
      targetY: height * 0.45,
      currentX: width * 0.5,
      currentY: height * 0.45,
      trail: Array.from({ length: TRAIL_COUNT }, () => ({
        x: width * 0.5,
        y: height * 0.45,
      })),
      trailFlat: new Float32Array(TRAIL_COUNT * 2),
      targetIntensity: 0,
      currentIntensity: 0,
      hasPointerPosition: false,
      rafId: 0,
      lastTime: 0,
    };

    const scheduleRender = () => {
      if (!state.rafId) {
        state.rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const syncCanvasSize = () => {
      width = wrapper.clientWidth || 1280;
      height = wrapper.clientHeight || 640;
      if (gl && canvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.round(width * dpr));
        canvas.height = Math.max(1, Math.round(height * dpr));
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
      if (state.currentIntensity > 0.004 || state.targetIntensity > 0) {
        scheduleRender();
      }
    };

    syncCanvasSize();
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncCanvasSize) : null;
    if (resizeObserver) resizeObserver.observe(wrapper);

    function renderFrame(timestamp) {
      state.rafId = 0;

      if (!isEffectAllowed()) {
        state.currentIntensity = 0;
        state.targetIntensity = 0;
        if (canvas) canvas.style.opacity = "0";
        wrapper.style.setProperty("--hero-glow-opacity", "0");
        return;
      }

      const dt = state.lastTime ? Math.min((timestamp - state.lastTime) / 16.667, 3) : 1;
      state.lastTime = timestamp;

      // Frame-rate independent smooth interpolation for jitter-free motion & comet tail
      const posEase = 1 - Math.pow(1 - 0.28, dt);
      const trailEase = 1 - Math.pow(1 - 0.22, dt);
      const fadeEase = 1 - Math.pow(1 - (state.targetIntensity > state.currentIntensity ? 0.18 : 0.13), dt);

      state.currentX += (state.targetX - state.currentX) * posEase;
      state.currentY += (state.targetY - state.currentY) * posEase;
      state.trail[0].x = state.currentX;
      state.trail[0].y = state.currentY;
      for (let i = 1; i < TRAIL_COUNT; i += 1) {
        const prev = state.trail[i - 1];
        const curr = state.trail[i];
        curr.x += (prev.x - curr.x) * trailEase;
        curr.y += (prev.y - curr.y) * trailEase;
      }
      for (let i = 0; i < TRAIL_COUNT; i += 1) {
        state.trailFlat[i * 2] = state.trail[i].x;
        state.trailFlat[i * 2 + 1] = state.trail[i].y;
      }
      state.currentIntensity += (state.targetIntensity - state.currentIntensity) * fadeEase;

      const settledOut = state.targetIntensity === 0 && state.currentIntensity < 0.004;
      if (settledOut) {
        state.currentIntensity = 0;
        state.lastTime = 0;
        if (canvas) canvas.style.opacity = "0";
        wrapper.style.setProperty("--hero-glow-opacity", "0");
        return;
      }

      const [r, g, b] = getInterpolatedGlowColor(timestamp || performance.now(), isDarkRef.current);

      if (gl && program && textureReady && canvas) {
        canvas.style.opacity = "1";
        gl.useProgram(program);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, patternTex);
        gl.uniform1i(uniforms.patternTex, 0);
        gl.uniform2f(uniforms.resolution, width, height);
        gl.uniform2fv(uniforms.trail, state.trailFlat);
        gl.uniform1f(uniforms.intensity, state.currentIntensity);
        gl.uniform1f(uniforms.isDark, isDarkRef.current ? 1.0 : 0.0);
        gl.uniform3f(uniforms.glowColor, r / 255, g / 255, b / 255);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else if (cssFallbackActive) {
        wrapper.style.setProperty("--hero-mx", `${state.currentX.toFixed(1)}px`);
        wrapper.style.setProperty("--hero-my", `${state.currentY.toFixed(1)}px`);
        wrapper.style.setProperty("--hero-glow-opacity", state.currentIntensity.toFixed(3));
        wrapper.style.setProperty(
          "--hero-glow-rgb",
          `${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)}`
        );
      }

      const isVisible = state.currentIntensity > 0.004 || state.targetIntensity > 0;
      const needsMoreFrames =
        isVisible ||
        Math.abs(state.targetX - state.currentX) > 0.2 ||
        Math.abs(state.targetY - state.currentY) > 0.2 ||
        Math.abs(state.targetIntensity - state.currentIntensity) > 0.004;

      if (needsMoreFrames) {
        state.rafId = window.requestAnimationFrame(renderFrame);
      } else {
        state.lastTime = 0;
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === "touch" || !isEffectAllowed()) return;

      const rect = wrapper.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;

      // Ignore pointers outside the wall bounds (e.g., overflowing feature card bottoms)
      if (localX < 0 || localX > rect.width || localY < 0 || localY > rect.height) {
        if (state.targetIntensity !== 0) {
          state.targetIntensity = 0;
          scheduleRender();
        }
        return;
      }

      if (!state.hasPointerPosition || state.currentIntensity === 0) {
        state.currentX = localX;
        state.currentY = localY;
        for (let i = 0; i < TRAIL_COUNT; i += 1) {
          state.trail[i].x = localX;
          state.trail[i].y = localY;
        }
        state.hasPointerPosition = true;
      }

      state.targetX = localX;
      state.targetY = localY;
      state.targetIntensity = 1;
      scheduleRender();
    };

    const handlePointerLeave = () => {
      state.targetIntensity = 0;
      scheduleRender();
    };

    const handlePreferenceChange = () => {
      if (!isEffectAllowed()) {
        state.targetIntensity = 0;
        state.currentIntensity = 0;
        if (canvas) canvas.style.opacity = "0";
        wrapper.style.setProperty("--hero-glow-opacity", "0");
      }
    };

    host.addEventListener("pointermove", handlePointerMove, { passive: true });
    host.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    reducedMotionQuery.addEventListener("change", handlePreferenceChange);
    coarsePointerQuery.addEventListener("change", handlePreferenceChange);

    return () => {
      if (state.rafId) window.cancelAnimationFrame(state.rafId);
      if (resizeObserver) resizeObserver.disconnect();
      host.removeEventListener("pointermove", handlePointerMove);
      host.removeEventListener("pointerleave", handlePointerLeave);
      reducedMotionQuery.removeEventListener("change", handlePreferenceChange);
      coarsePointerQuery.removeEventListener("change", handlePreferenceChange);

      if (gl) {
        if (patternTex) gl.deleteTexture(patternTex);
        if (quadBuffer) gl.deleteBuffer(quadBuffer);
        if (program) gl.deleteProgram(program);
      }
    };
  }, [interactive, containerRef]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#f8f9fa] dark:bg-[#0d161a]"
      style={
        interactive
          ? {
              "--hero-mx": "50%",
              "--hero-my": "45%",
              "--hero-glow-opacity": 0,
              "--hero-glow-rgb": "11, 148, 136",
            }
          : undefined
      }
    >
      {/* Original crisp white brick-wall pattern */}
      <div
        className="absolute inset-0 bg-repeat opacity-[0.05]"
        style={{
          backgroundImage: "url('/hero-pattern.png')",
          backgroundSize: "84px 88px",
        }}
      />

      {/* Interactive WebGL 3D Raised Wall + #0B4F4A Teal Glow */}
      {interactive && !useCssFallback && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full opacity-0"
        />
      )}

      {/* Lightweight CSS fallback if WebGL2 context is unavailable */}
      {interactive && useCssFallback && (
        <div
          className="hero-wall-fallback absolute inset-0"
          style={{ opacity: "var(--hero-glow-opacity, 0)" }}
        >
          <div className="hero-wall-fallback__glow" />
          <div className="hero-wall-fallback__bricks" />
          <div className="hero-wall-fallback__relief" />
        </div>
      )}
    </div>
  );
}
