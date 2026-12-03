import React, { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

const PIXEL_COLUMNS = 12;
const PIXEL_ROWS = 8;

export default function PixelCurtainImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  loading = "lazy",
}) {
  const imageRef = useRef(null);
  const [tiles, setTiles] = useState([]);

  const createTiles = useCallback((image) => {
    const canvas = document.createElement("canvas");
    canvas.width = PIXEL_COLUMNS;
    canvas.height = PIXEL_ROWS;

    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) {
      setTiles([]);
      return;
    }

    const container = image.parentElement;
    const containerRatio =
      container && container.clientWidth > 0 && container.clientHeight > 0
        ? container.clientWidth / container.clientHeight
        : image.naturalWidth / image.naturalHeight;
    const imageRatio = image.naturalWidth / image.naturalHeight;
    let sourceX = 0;
    let sourceY = 0;
    let sourceWidth = image.naturalWidth;
    let sourceHeight = image.naturalHeight;

    if (imageRatio > containerRatio) {
      sourceWidth = image.naturalHeight * containerRatio;
      sourceX = (image.naturalWidth - sourceWidth) / 2;
    } else {
      sourceHeight = image.naturalWidth / containerRatio;
      sourceY = (image.naturalHeight - sourceHeight) / 2;
    }

    context.drawImage(
      image,
      sourceX,
      sourceY,
      sourceWidth,
      sourceHeight,
      0,
      0,
      PIXEL_COLUMNS,
      PIXEL_ROWS
    );
    const { data } = context.getImageData(
      0,
      0,
      PIXEL_COLUMNS,
      PIXEL_ROWS
    );

    setTiles(
      Array.from({ length: PIXEL_COLUMNS * PIXEL_ROWS }, (_, index) => {
        const pixelOffset = index * 4;
        const row = Math.floor(index / PIXEL_COLUMNS);
        const column = index % PIXEL_COLUMNS;
        const diagonal = row + column;
        const useBrandColor = diagonal % 3 === 0;

        return {
          color: useBrandColor
            ? diagonal % 2 === 0
              ? "var(--color-primary)"
              : "var(--color-primary-hover)"
            : `rgb(${data[pixelOffset]}, ${data[pixelOffset + 1]}, ${data[pixelOffset + 2]})`,
          order: diagonal,
          exitX: column < PIXEL_COLUMNS / 2 ? "-110vw" : "110vw",
        };
      })
    );
  }, []);

  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth > 0) {
      createTiles(image);
    }
  }, [createTiles, src]);

  return (
    <Reveal
      threshold={0.25}
      className={`pixel-curtain ${className}`.trim()}
    >
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        loading={loading}
        onLoad={(event) => createTiles(event.currentTarget)}
        className={`block ${imageClassName}`.trim()}
      />
      {tiles.length > 0 && (
        <div className="pixel-curtain__tiles" aria-hidden="true">
          {tiles.map((tile, index) => (
            <span
              key={index}
              className="pixel-curtain__tile"
              style={{
                backgroundColor: tile.color,
                "--pixel-delay": `${tile.order * 22}ms`,
                "--pixel-exit-x": tile.exitX,
              }}
            />
          ))}
        </div>
      )}
    </Reveal>
  );
}
