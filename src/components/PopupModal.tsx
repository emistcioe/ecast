import React, { useEffect, useState } from "react";
import Link from "next/link";
import { formatDistanceToNowStrict, isValid } from "date-fns";
import {
  CalendarDays,
  Check,
  Image as ImageIcon,
  Maximize2,
  Pin,
  X,
} from "lucide-react";

interface PopupModalProps {
  imageUrl: string;
  title: string;
  description?: string;
  onClose: () => void;
  type: "notice" | "event";
  postedBy?: string;
  postedAt?: string;
  detailsHref?: string;
}

export const PopupModal: React.FC<PopupModalProps> = ({
  imageUrl,
  title,
  description,
  onClose,
  type,
  postedBy,
  postedAt,
  detailsHref,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger animation on mount
    setTimeout(() => setIsVisible(true), 100);

    // Prevent body scroll when modal is open
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300); // Wait for animation to complete
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  const pillClass =
    type === "event"
      ? "border-blue-500/40 bg-blue-500/20 text-blue-200"
      : "border-purple-500/40 bg-purple-500/20 text-purple-200";

  const postedDate = postedAt ? new Date(postedAt) : null;
  const postedAgo =
    postedDate && isValid(postedDate)
      ? formatDistanceToNowStrict(postedDate, { addSuffix: true })
      : null;
  const postedMeta = postedBy
    ? [`Posted by ${postedBy}`, postedAgo].filter(Boolean).join(" • ")
    : postedAgo
    ? `Posted ${postedAgo}`
    : null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 transition-opacity duration-300 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      onClick={handleBackdropClick}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      {/* Modal Content */}
      <div
        className={`relative flex w-full max-w-3xl max-h-[90vh] flex-col overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900 shadow-2xl shadow-black/60 transform transition-all duration-300 ${
          isVisible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        }`}
      >
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-700/60 bg-slate-800/50 px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${pillClass}`}
            >
              {type === "event" ? (
                <CalendarDays className="h-3 w-3" />
              ) : (
                <Pin className="h-3 w-3" />
              )}
              {type === "event" ? "Event" : "Pinned Notice"}
            </span>
            {postedMeta && (
              <p className="mt-1.5 truncate text-sm text-slate-400">
                {postedMeta}
              </p>
            )}
          </div>

          {/* Close Button */}
          <button
            onClick={handleClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-600/70 bg-slate-800 text-slate-300 transition-colors hover:bg-slate-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            aria-label="Close popup"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content Container */}
        <div className="min-h-0 flex-1 overflow-y-auto custom-scrollbar px-5 py-5 sm:px-6 sm:py-6">
          {/* Image Section */}
          <div className="relative overflow-hidden rounded-xl border border-slate-700/60 bg-black">
            <img
              src={imageUrl}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
            />
            <img
              src={imageUrl}
              alt={title}
              className="relative mx-auto block max-h-[50vh] w-full object-contain"
            />
            <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-md bg-slate-900/85 px-2.5 py-1.5 text-xs backdrop-blur-sm">
              <ImageIcon className="h-3.5 w-3.5 shrink-0 text-slate-300" />
              <span className="font-semibold uppercase tracking-wider text-slate-300">
                Attachment
              </span>
            </div>
            <a
              href={imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-md bg-slate-900/85 text-slate-200 backdrop-blur-sm transition-colors hover:bg-slate-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              aria-label="Open image in new tab"
            >
              <Maximize2 className="h-4 w-4" />
            </a>
          </div>

          {/* Info Section */}
          <h2 className="mt-5 break-words text-2xl font-bold leading-snug text-white">
            {title}
          </h2>
          {description && (
            <p className="mt-2 whitespace-pre-line break-words leading-relaxed text-slate-300">
              {description}
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="flex shrink-0 flex-wrap items-center justify-end gap-3 border-t border-slate-700/60 bg-slate-800/50 px-5 py-4 sm:px-6">
          {detailsHref && (
            <Link
              href={detailsHref}
              onClick={handleClose}
              className="rounded-lg border border-slate-600 bg-slate-800 px-4 py-2 text-sm font-semibold text-slate-100 no-underline transition-colors hover:bg-slate-700 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
              View Details
            </Link>
          )}
          <button
            onClick={handleClose}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
          >
            <Check className="h-4 w-4" />
            Mark as Read
          </button>
        </div>
      </div>
    </div>
  );
};
