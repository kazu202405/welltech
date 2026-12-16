"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { works, workPhotos, workCover, formatWorkDate, type Work, type WorkSector } from "@/lib/works";

type Filter = "すべて" | WorkSector;
const filters: Filter[] = ["すべて", "官公庁", "民間"];

type Viewer = { work: Work; index: number } | null;

export function WorksList() {
  const [filter, setFilter] = useState<Filter>("すべて");
  const [viewer, setViewer] = useState<Viewer>(null);

  const shown = filter === "すべて" ? works : works.filter((w) => w.sector === filter);
  const countOf = (f: Filter) => (f === "すべて" ? works.length : works.filter((w) => w.sector === f).length);

  const close = useCallback(() => setViewer(null), []);
  const step = useCallback((d: number) => {
    setViewer((v) => {
      if (!v) return v;
      const n = v.work.photoCount;
      return { ...v, index: (v.index + d + n) % n };
    });
  }, []);

  // 拡大表示中：Escで閉じる・左右キーで送る・裏のスクロールを止める
  useEffect(() => {
    if (!viewer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [viewer, close, step]);

  return (
    <>
      {/* 絞り込み */}
      <div className="flex flex-wrap gap-2 mb-12" role="tablist" aria-label="発注者の区分で絞り込む">
        {filters.map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--wt-primary)] border-[var(--wt-primary)] text-white"
                  : "bg-white border-[var(--wt-primary)]/20 text-[var(--wt-dark)] hover:border-[var(--wt-primary)]"
              }`}
            >
              {f}
              <span className={`ml-2 text-xs ${active ? "text-white/70" : "text-[var(--wt-gray-light)]"}`}>{countOf(f)}件</span>
            </button>
          );
        })}
      </div>

      {/* 一覧（新しい順） */}
      <ol className="divide-y divide-[var(--wt-primary)]/10 border-y border-[var(--wt-primary)]/10">
        {shown.map((work) => {
          const photos = workPhotos(work);
          return (
            <li key={work.slug} className="py-8 md:py-10 grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10">
              <button
                type="button"
                onClick={() => setViewer({ work, index: (work.cover ?? 1) - 1 })}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-[var(--wt-bg)] cursor-zoom-in"
                aria-label={`${work.title}の写真を拡大する`}
              >
                <Image
                  src={workCover(work)}
                  alt={`${work.title}｜ウェルテック施工実績`}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>

              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs mb-3">
                  <time dateTime={work.date} className="font-mono font-semibold text-[var(--wt-primary)]">
                    {formatWorkDate(work.date)}
                  </time>
                  <span
                    className={`px-2 py-0.5 rounded font-semibold ${
                      work.sector === "官公庁"
                        ? "bg-[var(--wt-bg-dark)] text-white"
                        : "bg-[var(--wt-primary)]/10 text-[var(--wt-primary-dark)]"
                    }`}
                  >
                    {work.sector}
                  </span>
                  <span className="text-[var(--wt-gray)]">{work.category}</span>
                </div>
                <h3 className="text-lg md:text-xl font-bold text-[var(--wt-dark)] leading-snug mb-4">{work.title}</h3>
                <dl className="grid grid-cols-[5em_1fr] gap-y-1 text-sm text-[var(--wt-gray)] mb-6">
                  <dt className="text-[var(--wt-gray-light)]">発注者</dt>
                  <dd>{work.client}</dd>
                  {work.location && (
                    <>
                      <dt className="text-[var(--wt-gray-light)]">場所</dt>
                      <dd>{work.location}</dd>
                    </>
                  )}
                </dl>
                {photos.length > 1 && (
                  <div className="mt-auto flex flex-wrap gap-2">
                    {photos.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setViewer({ work, index: i })}
                        className="relative w-16 h-16 md:w-20 md:h-20 overflow-hidden rounded bg-[var(--wt-bg)] cursor-zoom-in ring-[var(--wt-primary)] hover:ring-2"
                        aria-label={`${work.title}の写真 ${i + 1}枚目を拡大する`}
                      >
                        <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {/* 拡大表示 */}
      {viewer && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={`${viewer.work.title}の写真`}
          onClick={close}
        >
          <button
            type="button"
            onClick={close}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white cursor-pointer"
            aria-label="閉じる"
          >
            <X className="w-7 h-7" />
          </button>

          <div className="relative w-[92vw] h-[78vh]" onClick={(e) => e.stopPropagation()}>
            {/* 読み込み中の印（写真が出ると、写真の下に隠れる） */}
            <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <div className="w-10 h-10 rounded-full border-2 border-white/20 border-t-white/80 animate-spin" />
            </div>
            <Image
              key={viewer.index}
              src={workPhotos(viewer.work)[viewer.index]}
              alt={`${viewer.work.title} ${viewer.index + 1}枚目`}
              fill
              sizes="92vw"
              className="object-contain"
            />
          </div>

          {viewer.work.photoCount > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-2 text-white/70 hover:text-white cursor-pointer"
                aria-label="前の写真"
              >
                <ChevronLeft className="w-9 h-9" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-2 text-white/70 hover:text-white cursor-pointer"
                aria-label="次の写真"
              >
                <ChevronRight className="w-9 h-9" />
              </button>
            </>
          )}

          <p className="absolute bottom-5 left-0 right-0 text-center text-white/80 text-sm px-4">
            {viewer.work.title}
            {viewer.work.photoCount > 1 && (
              <span className="ml-3 text-white/50 font-mono">
                {viewer.index + 1} / {viewer.work.photoCount}
              </span>
            )}
          </p>
        </div>
      )}
    </>
  );
}
