import { motion } from "motion/react";
import type { Chapter, ChapterSection, PullQuote } from "../data/chapters";

interface ChapterReaderProps {
  chapter: Chapter;
  chapterIndex: number;
  totalChapters: number;
  onPrev: () => void;
  onNext: () => void;
}

function PullQuoteBlock({ quote }: { quote: PullQuote }) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="my-8 mx-0 sm:mx-4 p-6 border-l-4 border-gold bg-gold/5 rounded-sm relative"
    >
      <div className="absolute -top-3 left-5 text-gold text-4xl font-playfair leading-none opacity-60">
        &ldquo;
      </div>
      <p className="font-playfair text-lg sm:text-xl italic text-cream leading-relaxed pt-2">
        {quote.text}
      </p>
      {quote.attribution && (
        <footer className="mt-3 text-gold-dim text-sm font-dmsans">
          — {quote.attribution}
        </footer>
      )}
    </motion.blockquote>
  );
}

function SectionBlock({ section }: { section: ChapterSection }) {
  return (
    <div className="mb-8">
      {section.heading && (
        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="font-playfair text-xl sm:text-2xl text-gold mb-4 flex items-center gap-3"
        >
          <span className="text-gold-dim text-sm">✦</span>
          {section.heading}
        </motion.h3>
      )}
      {section.paragraphs.map((para, i) => (
        <motion.p
          // biome-ignore lint/suspicious/noArrayIndexKey: static content paragraphs
          key={i}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
          className="text-cream-dim font-dmsans text-base sm:text-lg leading-relaxed mb-5"
        >
          {para}
        </motion.p>
      ))}
    </div>
  );
}

export function ChapterReader({
  chapter,
  chapterIndex,
  totalChapters,
  onPrev,
  onNext,
}: ChapterReaderProps) {
  const isFirstChapter = chapterIndex === 0;
  const isLastChapter = chapterIndex === totalChapters - 1;

  // Interleave sections and pull quotes
  const contentBlocks: Array<
    | { type: "section"; data: ChapterSection }
    | { type: "quote"; data: PullQuote }
  > = [];
  chapter.sections.forEach((section, i) => {
    contentBlocks.push({ type: "section", data: section });
    // Insert a pull quote after certain sections
    if (chapter.pullQuotes[i]) {
      contentBlocks.push({ type: "quote", data: chapter.pullQuotes[i] });
    }
  });

  return (
    <div className="min-h-screen" data-ocid="reader.page">
      {/* Chapter Header */}
      <div
        className="relative px-6 py-16 text-center border-b border-border"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.13 0.022 265) 0%, oklch(0.10 0.018 265) 100%)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 100% at 50% -20%, oklch(0.72 0.12 72 / 0.08) 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gold text-xs tracking-[0.4em] uppercase font-dmsans mb-3">
              Chapter {chapter.romanNumeral}
            </p>
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-gold-dim" />
              <span className="inline-flex items-center px-3 py-1 rounded-full border border-gold/30 text-gold-dim text-xs font-dmsans">
                {chapter.ageRange}
              </span>
              <span className="text-muted-foreground text-xs font-dmsans">
                {chapter.readingTime}
              </span>
              <div className="h-px w-8 bg-gold-dim" />
            </div>
            <h1 className="font-playfair text-4xl sm:text-5xl font-bold text-cream mb-4">
              {chapter.title}
            </h1>
            <p className="font-playfair italic text-gold-dim text-lg sm:text-xl">
              {chapter.tagline}
            </p>
          </motion.div>

          {/* Ornamental divider */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-dim" />
            <span className="text-gold">✦</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-dim" />
          </div>
        </div>
      </div>

      {/* Chapter Content */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        {contentBlocks.map((block, i) =>
          block.type === "section" ? (
            <SectionBlock
              // biome-ignore lint/suspicious/noArrayIndexKey: static ordered content
              key={`s-${i}`}
              section={block.data as ChapterSection}
            />
          ) : (
            <PullQuoteBlock
              // biome-ignore lint/suspicious/noArrayIndexKey: static ordered content
              key={`q-${i}`}
              quote={block.data as PullQuote}
            />
          ),
        )}

        {/* Chapter end ornament */}
        <div className="flex items-center justify-center gap-4 my-12">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-gold-dim opacity-50" />
          <span className="text-gold text-xl">👑</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-gold-dim opacity-50" />
        </div>

        {/* Navigation */}
        <div
          className="flex items-center justify-between gap-4 mt-8"
          data-ocid="reader.panel"
        >
          <button
            type="button"
            onClick={onPrev}
            className="flex items-center gap-2 px-5 py-3 border border-border hover:border-gold/40 hover:bg-card text-cream-dim hover:text-cream transition-all rounded-sm font-dmsans text-sm"
            data-ocid="reader.pagination_prev"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <title>Previous</title>
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {isFirstChapter ? "Contents" : "Previous"}
          </button>

          <span className="text-muted-foreground text-xs font-dmsans">
            {chapterIndex + 1} of {totalChapters}
          </span>

          <button
            type="button"
            onClick={onNext}
            className="flex items-center gap-2 px-5 py-3 border border-gold/30 hover:border-gold gold-gradient text-navy font-playfair font-semibold transition-all rounded-sm text-sm hover:shadow-gold"
            data-ocid="reader.pagination_next"
          >
            {isLastChapter ? "Epilogue" : "Next Chapter"}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <title>Next</title>
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-6 px-6 text-center mt-8">
        <p className="text-muted-foreground text-xs font-dmsans">
          © {new Date().getFullYear()}. Built with{" "}
          <span className="text-gold">♥</span> using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:text-gold-bright transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
