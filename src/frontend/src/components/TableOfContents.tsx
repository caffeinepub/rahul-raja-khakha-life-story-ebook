import { motion } from "motion/react";
import type { Chapter } from "../data/chapters";

interface TableOfContentsProps {
  chapters: Chapter[];
  onSelectChapter: (index: number) => void;
  onSelectEpilogue: () => void;
  onBack: () => void;
}

export function TableOfContents({
  chapters,
  onSelectChapter,
  onSelectEpilogue,
  onBack,
}: TableOfContentsProps) {
  return (
    <div className="min-h-screen bg-background" data-ocid="toc.page">
      {/* Hero header */}
      <div
        className="relative py-20 px-6 text-center border-b border-border"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.13 0.022 265) 0%, oklch(0.10 0.018 265) 100%)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 50% 0%, oklch(0.72 0.12 72 / 0.07) 0%, transparent 70%)",
          }}
        />

        <button
          type="button"
          onClick={onBack}
          className="absolute top-6 left-6 text-gold-dim hover:text-gold text-sm font-dmsans flex items-center gap-2 transition-colors"
          data-ocid="toc.link"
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
            <title>Back to cover</title>
            <polyline points="15 18 9 12 15 6" />
          </svg>
          Cover
        </button>

        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-gold text-xs tracking-[0.4em] uppercase font-dmsans mb-3">
            Complete Biography
          </p>
          <h1 className="font-playfair text-4xl sm:text-5xl font-bold gold-text-gradient mb-2">
            Rahul Raja Khakha 👑
          </h1>
          <p className="text-cream-dim font-playfair italic text-lg">
            A Story of Power, Purpose &amp; Rise
          </p>

          <div className="flex items-center justify-center gap-3 mt-5">
            <div className="h-px w-16 bg-gold-dim" />
            <span className="text-gold-dim text-sm">✦</span>
            <p className="text-muted-foreground text-sm font-dmsans">
              7 Chapters · 1 Epilogue · Ages 0–25
            </p>
            <span className="text-gold-dim text-sm">✦</span>
            <div className="h-px w-16 bg-gold-dim" />
          </div>
        </motion.div>
      </div>

      {/* Chapter list */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        <p className="text-gold text-xs tracking-[0.35em] uppercase font-dmsans mb-8 text-center">
          Contents
        </p>

        <div className="space-y-3">
          {chapters.map((chapter, index) => (
            <motion.button
              type="button"
              key={chapter.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              onClick={() => onSelectChapter(index)}
              className="w-full text-left group"
              data-ocid={`toc.item.${index + 1}`}
            >
              <div className="flex items-center gap-5 p-5 border border-border rounded-sm hover:border-gold/40 hover:bg-card transition-all bg-card/40">
                <div className="flex-shrink-0 w-10 text-center">
                  <span className="font-playfair text-2xl text-gold-dim group-hover:text-gold transition-colors">
                    {chapter.romanNumeral}
                  </span>
                </div>
                <div className="w-px h-10 bg-border group-hover:bg-gold-dim transition-colors" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-playfair text-lg text-cream group-hover:text-gold-bright transition-colors">
                      {chapter.title}
                    </h3>
                    <span className="text-xs font-dmsans px-2 py-0.5 rounded-full border border-gold/20 text-gold-dim">
                      {chapter.ageRange}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground font-dmsans italic">
                    {chapter.tagline}
                  </p>
                </div>
                <div className="flex-shrink-0 flex flex-col items-end gap-1">
                  <span className="text-xs text-muted-foreground font-dmsans">
                    {chapter.readingTime}
                  </span>
                  <svg
                    className="text-gold-dim group-hover:text-gold group-hover:translate-x-1 transition-all"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <title>Open chapter</title>
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </div>
            </motion.button>
          ))}

          {/* Epilogue */}
          <motion.button
            type="button"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: chapters.length * 0.07 }}
            onClick={onSelectEpilogue}
            className="w-full text-left group"
            data-ocid="toc.item.8"
          >
            <div className="flex items-center gap-5 p-5 border border-gold/20 rounded-sm hover:border-gold/50 hover:bg-gold/5 transition-all bg-gold/5">
              <div className="flex-shrink-0 w-10 text-center">
                <span className="text-xl">👑</span>
              </div>
              <div className="w-px h-10 bg-gold/30 group-hover:bg-gold transition-colors" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="font-playfair text-lg text-gold group-hover:text-gold-bright transition-colors">
                    Epilogue
                  </h3>
                  <span className="text-xs font-dmsans px-2 py-0.5 rounded-full border border-gold/30 text-gold-dim">
                    Closing
                  </span>
                </div>
                <p className="text-sm text-muted-foreground font-dmsans italic">
                  The Legend Continues
                </p>
              </div>
              <div className="flex-shrink-0 flex flex-col items-end gap-1">
                <span className="text-xs text-muted-foreground font-dmsans">
                  3 min read
                </span>
                <svg
                  className="text-gold group-hover:translate-x-1 transition-all"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <title>Open epilogue</title>
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </div>
            </div>
          </motion.button>
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-16 bg-gold-dim opacity-50" />
            <span className="text-gold-dim text-sm">✦</span>
            <div className="h-px w-16 bg-gold-dim opacity-50" />
          </div>
          <p className="text-muted-foreground text-sm font-dmsans italic">
            &ldquo;The crown is earned, not given.&rdquo;
          </p>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-6 px-6 text-center">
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
