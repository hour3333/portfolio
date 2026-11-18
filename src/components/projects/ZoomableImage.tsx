"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";

/* ========================================================================
   ZoomableImage — project screenshot that opens full size
   ========================================================================
   - Click / tap the picture (or the "Enlarge" pill) to open it big in a
     native <dialog>: Esc, the × button, or a tap anywhere closes it
   - Upright phones: shown 60% of the screen tall, swipe sideways to pan
   - The dialog keeps focus inside while open and gives it back to the
     picture after; the page behind doesn't scroll (globals.css)
   - Opens with a short zoom (globals.css .lightbox); none with reduced motion
   - Without JavaScript the picture just shows as before
   ======================================================================== */

interface ZoomableImageProps {
  src: string;
  alt: string;
  /** Natural size of the file, so the big view keeps its shape */
  width?: number;
  height?: number;
  sizes?: string;
  priority?: boolean;
}

export const ZoomableImage: React.FC<ZoomableImageProps> = ({
  src,
  alt,
  width = 1600,
  height = 1000,
  sizes,
  priority = false,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        aria-label={`Enlarge: ${alt}`}
        className="group absolute inset-0 block cursor-zoom-in rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Image
          src={src}
          alt=""
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        />
        <span
          aria-hidden="true"
          className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-full border border-border bg-surface/90 px-2.5 py-1 font-mono text-[11px] text-primary shadow-md backdrop-blur-sm transition-transform duration-200 group-hover:-translate-y-0.5 sm:right-3 sm:bottom-3 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs"
        >
          <Maximize2 className="h-3 w-3 text-accent sm:h-3.5 sm:w-3.5" />
          Enlarge
        </span>
      </button>

      {/* Any click inside closes it: the backdrop, the picture or the × */}
      <dialog
        ref={dialogRef}
        aria-label={alt}
        onClick={() => dialogRef.current?.close()}
        // Safari doesn't focus a clicked button, so give focus back by hand
        onClose={() => triggerRef.current?.focus({ preventScroll: true })}
        className="lightbox fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none cursor-zoom-out items-center justify-center bg-transparent p-4 backdrop:bg-black/80 backdrop:backdrop-blur-sm open:flex sm:p-8"
      >
        {/* First in the dialog, so it gets the focus when it opens */}
        <button
          type="button"
          aria-label="Close"
          className="absolute top-3 right-3 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-white transition-colors hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <figure className="flex max-h-full w-full flex-col items-center gap-3">
          {/* Upright phones: a wide picture fitted to the width would be no
              bigger than on the page, so it's shown tall and you swipe sideways */}
          <div className="lightbox-image max-w-full overflow-x-auto overscroll-x-contain rounded-xl max-sm:portrait:w-full">
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes="(max-width: 640px) 200vw, 100vw"
              className="block h-auto max-h-[calc(100dvh-6rem)] w-auto max-w-full rounded-xl border border-white/10 object-contain shadow-2xl max-sm:portrait:h-[60dvh] max-sm:portrait:max-h-none max-sm:portrait:max-w-none"
            />
          </div>
          <figcaption className="text-center font-mono text-xs text-white/70">
            {alt}
            <span className="hidden sm:inline"> · Esc or click to close</span>
            <span className="hidden max-sm:landscape:inline"> · Tap to close</span>
            <span className="hidden max-sm:portrait:block">Swipe sideways to see more · tap to close</span>
          </figcaption>
        </figure>
      </dialog>
    </>
  );
};
