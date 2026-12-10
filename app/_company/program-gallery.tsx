"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";

type Photo = { src: string; alt: string; framing?: "close-up" };

export default function ProgramGallery({
  programName,
  photos,
}: {
  programName: string;
  photos: Photo[];
}) {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const move = (step: number) => {
    setIndex((current) => (current + step + photos.length) % photos.length);
    setDrag(0);
  };
  const finishGesture = (event: PointerEvent<HTMLDivElement>) => {
    const start = gesture.current;
    gesture.current = null;
    setDrag(0);
    if (!start) return;
    const distanceX = event.clientX - start.x;
    const distanceY = event.clientY - start.y;
    if (Math.abs(distanceX) > 45 && Math.abs(distanceX) > Math.abs(distanceY)) {
      move(distanceX < 0 ? 1 : -1);
    }
  };

  return (
    <section
      className="program-gallery"
      aria-label={`Dokumentasi ${programName}`}
      aria-roledescription="galeri foto"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div
        className={`gallery-stack${drag ? " is-dragging" : ""}`}
        style={{ "--drag-x": `${drag}px` } as CSSProperties}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          gesture.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!gesture.current) return;
          const dx = event.clientX - gesture.current.x;
          const dy = event.clientY - gesture.current.y;
          if (Math.abs(dx) > Math.abs(dy))
            setDrag(Math.max(-90, Math.min(90, dx)));
        }}
        onPointerUp={finishGesture}
        onPointerCancel={() => {
          gesture.current = null;
          setDrag(0);
        }}
      >
        {photos.map((photo, photoIndex) => {
          const position = (photoIndex - index + photos.length) % photos.length;
          return (
            <div
              key={`${photo.src}-${photo.framing ?? "original"}`}
              className="gallery-photo"
              data-position={position}
              data-framing={photo.framing}
              aria-hidden={position !== 0}
            >
              <img
                src={photo.src}
                alt={position === 0 ? photo.alt : ""}
                draggable={false}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
