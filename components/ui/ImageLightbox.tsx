"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import {
  CheckCircle2,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
  X,
  ZoomIn,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";

interface ImageLightboxProps {
  isOpen: boolean;
  imageSrc: string;
  imageAlt: string;
  title?: string;
  description?: string;
  category?: string;
  onClose: () => void;
}

export default function ImageLightbox({
  isOpen,
  imageSrc,
  imageAlt,
  title,
  description,
  category,
  onClose,
}: ImageLightboxProps) {
  const [zoom, setZoom] = useState(1);

  const resetZoom = useCallback(() => {
    setZoom(1);
  }, []);

  const increaseZoom = useCallback(() => {
    setZoom((current) =>
      Math.min(Number((current + 0.25).toFixed(2)), 3)
    );
  }, []);

  const decreaseZoom = useCallback(() => {
    setZoom((current) =>
      Math.max(Number((current - 0.25).toFixed(2)), 0.75)
    );
  }, []);

  useEffect(() => {
    if (!isOpen) {
      setZoom(1);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key === "+" || event.key === "=") {
        increaseZoom();
      }

      if (event.key === "-") {
        decreaseZoom();
      }

      if (event.key === "0") {
        resetZoom();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [
    isOpen,
    onClose,
    increaseZoom,
    decreaseZoom,
    resetZoom,
  ]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#02050a]/95 p-3 backdrop-blur-xl sm:p-5 lg:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
          role="dialog"
          aria-modal="true"
          aria-label={title || "Portfolio evidence preview"}
        >
          {/* Ambient background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="absolute left-[10%] top-[5%] h-[300px] w-[300px] rounded-full bg-blue-500/[0.08] blur-[120px]" />

            <div className="absolute bottom-[5%] right-[10%] h-[350px] w-[350px] rounded-full bg-cyan-400/[0.06] blur-[130px]" />
          </div>

          {/* Main viewer */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.96,
              y: 16,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 16,
            }}
            transition={{
              duration: 0.25,
              ease: "easeOut",
            }}
            className="relative z-10 flex max-h-[94vh] w-full max-w-[1500px] flex-col overflow-hidden rounded-[1.5rem] border border-white/[0.10] bg-[#08101c]/95 shadow-[0_30px_100px_rgba(0,0,0,.55)]"
          >
            {/* Header */}
            <header className="relative z-20 flex shrink-0 items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0a1422]/95 px-4 py-3 backdrop-blur-xl sm:px-6 sm:py-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-400/[0.08] text-blue-300 sm:flex">
                  <ZoomIn size={18} />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate text-sm font-semibold text-white sm:text-base">
                      {title || "Portfolio Work Sample"}
                    </h2>

                    <span className="hidden items-center gap-1 rounded-full border border-emerald-400/15 bg-emerald-400/[0.07] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-emerald-300 sm:inline-flex">
                      <CheckCircle2 size={11} />
                      Verified Work
                    </span>
                  </div>

                  {category && (
                    <p className="mt-1 truncate text-[11px] text-slate-500">
                      {category}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.10] bg-white/[0.04] text-slate-300 transition hover:border-white/[0.18] hover:bg-white/[0.09] hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
                aria-label="Close image preview"
              >
                <X size={19} />
              </button>
            </header>

            {/* Description */}
            {description && (
              <div className="relative z-10 shrink-0 border-b border-white/[0.06] bg-[#091320]/80 px-4 py-3 sm:px-6">
                <p className="max-w-4xl text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6">
                  {description}
                </p>
              </div>
            )}

            {/* Image canvas */}
            <div
              className="relative min-h-0 flex-1 overflow-auto bg-[#03070d]"
              onWheel={(event) => {
                if (event.deltaY < 0) {
                  increaseZoom();
                } else {
                  decreaseZoom();
                }
              }}
            >
              <div className="flex min-h-[52vh] min-w-full items-center justify-center p-5 sm:min-h-[58vh] sm:p-8 lg:p-10">
                <motion.div
                  animate={{
                    scale: zoom,
                  }}
                  transition={{
                    duration: 0.18,
                    ease: "easeOut",
                  }}
                  style={{
                    transformOrigin: "center center",
                  }}
                  className="relative shrink-0"
                >
                  <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-black shadow-2xl">
                    <Image
                      src={imageSrc}
                      alt={imageAlt}
                      width={2200}
                      height={1500}
                      priority
                      className="block h-auto max-h-[65vh] w-auto max-w-[88vw] object-contain"
                    />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Controls */}
            <footer className="relative z-20 flex shrink-0 flex-col gap-3 border-t border-white/[0.08] bg-[#08101c]/95 px-4 py-3 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-slate-600 sm:flex">
                  <Maximize2 size={13} />
                  <span>Evidence Preview</span>
                </div>

                <span className="text-xs text-slate-500">
                  {Math.round(zoom * 100)}%
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 sm:justify-end">
                <div className="flex items-center overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.035]">
                  <button
                    type="button"
                    onClick={decreaseZoom}
                    disabled={zoom <= 0.75}
                    className="flex h-9 w-9 items-center justify-center text-slate-400 transition hover:bg-white/[0.07] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                    aria-label="Zoom out"
                  >
                    <Minus size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={resetZoom}
                    className="flex h-9 items-center gap-1.5 border-x border-white/[0.08] px-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400 transition hover:bg-white/[0.07] hover:text-white"
                    aria-label="Reset zoom"
                  >
                    <RotateCcw size={13} />

                    <span className="hidden sm:inline">
                      Reset
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={increaseZoom}
                    disabled={zoom >= 3}
                    className="flex h-9 w-9 items-center justify-center text-slate-400 transition hover:bg-white/[0.07] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                    aria-label="Zoom in"
                  >
                    <Plus size={15} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.035] px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-white/[0.16] hover:bg-white/[0.07] hover:text-white"
                >
                  Close
                </button>
              </div>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}