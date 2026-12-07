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
uniform vec2 uMouse;
uniform float uIntensity;
uniform float uIsDark;

void main() {
  // Convert WebGL UV (bottom-left origin) to CSS pixels (top-left origin)
  vec2 p = vec2(vUv.x * uResolution.x, (1.0 - vUv.y) * uResolution.y);
  vec2 delta = p - uMouse;
  float dist2 = dot(delta, delta);

  // Smooth compact Gaussian dome height field (tighter, lighter surface bulge)
  const float s1 = 68.0;
  const float s2 = 112.0;
  float g1 = exp(-dist2 / (2.0 * s1 * s1));
  float g2 = exp(-dist2 / (2.0 * s2 * s2));
  float h = (0.72 * g1 + 0.28 * g2) * uIntensity;

  // Analytical surface gradient & 3D surface normal
  float dhdrOverR = -((0.72 * g1) / (s1 * s1) + (0.28 * g2) / (s2 * s2)) * uIntensity;
  vec2 gradH = dhdrOverR * delta;
  vec3 normal = normalize(vec3(-gradH.x * 20.0, -gradH.y * 20.0, 1.0));

  // Subtle convex bulge displacement focused close to the pointer
  vec2 samplePos = p - delta * (0.062 * h);
  vec4 tex = texture(uPatternTex, samplePos / vec2(84.0, 88.0));
  float mortarMask = tex.a;
  vec3 mortarBaseRgb = mortarMask > 0.004 ? tex.rgb / mortarMask : vec3(0.28, 0.35, 1.0);

  // Brand colors
  vec3 wallLight = vec3(248.0 / 255.0, 249.0 / 255.0, 250.0 / 255.0);
  vec3 wallDark = vec3(13.0 / 255.0, 22.0 / 255.0, 26.0 / 255.0);
  vec3 wallColor = mix(wallLight, wallDark, uIsDark);
  vec3 tealBase = mix(
    vec3(11.0 / 255.0, 79.0 / 255.0, 74.0 / 255.0),
    vec3(20.0 / 255.0, 184.0 / 255.0, 166.0 / 255.0),
    uIsDark
  );   // #0B4F4A -> #14B8A6 in dark mode
  vec3 tealMist = vec3(24.0 / 255.0, 126.0 / 255.0, 118.0 / 255.0);

  // Smooth continuous #0B4F4A radial backlight (peaks smoothly at center, no hollow ring or white spot)
  const float sGlow = 142.0;
  float glowAura = exp(-dist2 / (2.0 * sGlow * sGlow)) * uIntensity;
  vec3 glowTint = mix(tealBase, tealMist, 0.30 * glowAura);
  wallColor = mix(wallColor, glowTint, clamp(glowAura * 0.28, 0.0, 0.28));

  // Subtle overhead directional relief without erasing the teal glow with a white hotspot
  vec3 lightDir = normalize(vec3(-0.38, -0.82, 0.43));
  float slopeDelta = dot(normal, lightDir) - lightDir.z;

  float upperLight = smoothstep(0.0, 0.28, slopeDelta);
  float lowerSlopeShadow = smoothstep(0.0, 0.28, -slopeDelta);

  // Soft directional shadow on the opposite (lower-right) side of the raised dome
  vec2 shadowDelta = p - (uMouse + vec2(9.0, 17.0));
  const float sShadow = 96.0;
  float castField = exp(-dot(shadowDelta, shadowDelta) / (2.0 * sShadow * sShadow)) * uIntensity;
  float oppositeSideWeight = smoothstep(-18.0, 78.0, shadowDelta.y * 0.88 + shadowDelta.x * 0.42);
  float shadowStrength = lowerSlopeShadow * 0.065 + castField * oppositeSideWeight * 0.075;

  vec3 shadowColor = mix(vec3(15.0 / 255.0, 23.0 / 255.0, 42.0 / 255.0), tealBase, 0.55);
  wallColor = mix(wallColor, shadowColor, clamp(shadowStrength, 0.0, 0.14));
  wallColor += vec3(0.055) * upperLight;

  // Slightly enhance brick mortar visibility and subtle teal backlight seepage on the raised surface
  float mortarOpacity = 0.05 + 0.15 * h;
  vec3 mortarColor = mix(mortarBaseRgb, tealBase, 0.78 * clamp(h * 1.45, 0.0, 1.0));
  wallColor = mix(wallColor, mortarColor, clamp(mortarOpacity * mortarMask, 0.0, 0.35));

  outColor = vec4(clamp(wallColor, 0.0, 1.0), 1.0);
}
`;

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
          mouse: gl.getUniformLocation(program, "uMouse"),
          intensity: gl.getUniformLocation(program, "uIntensity"),
          isDark: gl.getUniformLocation(program, "uIsDark"),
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

    const state = {
      targetX: width * 0.5,
      targetY: height * 0.45,
      currentX: width * 0.5,
      currentY: height * 0.45,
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

      // Frame-rate independent smooth interpolation for jitter-free motion & settling
      const posEase = 1 - Math.pow(1 - 0.16, dt);
      const fadeEase = 1 - Math.pow(1 - (state.targetIntensity > state.currentIntensity ? 0.18 : 0.13), dt);

      state.currentX += (state.targetX - state.currentX) * posEase;
      state.currentY += (state.targetY - state.currentY) * posEase;
      state.currentIntensity += (state.targetIntensity - state.currentIntensity) * fadeEase;

      const settledOut = state.targetIntensity === 0 && state.currentIntensity < 0.004;
      if (settledOut) {
        state.currentIntensity = 0;
        state.lastTime = 0;
        if (canvas) canvas.style.opacity = "0";
        wrapper.style.setProperty("--hero-glow-opacity", "0");
        return;
      }

      if (gl && program && textureReady && canvas) {
        canvas.style.opacity = "1";
        gl.useProgram(program);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, patternTex);
        gl.uniform1i(uniforms.patternTex, 0);
        gl.uniform2f(uniforms.resolution, width, height);
        gl.uniform2f(uniforms.mouse, state.currentX, state.currentY);
        gl.uniform1f(uniforms.intensity, state.currentIntensity);
        gl.uniform1f(uniforms.isDark, isDarkRef.current ? 1.0 : 0.0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else if (cssFallbackActive) {
        wrapper.style.setProperty("--hero-mx", `${state.currentX.toFixed(1)}px`);
        wrapper.style.setProperty("--hero-my", `${state.currentY.toFixed(1)}px`);
        wrapper.style.setProperty("--hero-glow-opacity", state.currentIntensity.toFixed(3));
      }

      const needsMoreFrames =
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
