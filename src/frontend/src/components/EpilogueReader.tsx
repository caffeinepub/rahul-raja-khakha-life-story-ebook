import { motion } from "motion/react";
import type { Epilogue } from "../data/chapters";

interface EpilogueReaderProps {
  epilogue: Epilogue;
  onPrev: () => void;
  onBackToContents: () => void;
}

export function EpilogueReader({
  epilogue,
  onPrev,
  onBackToContents,
}: EpilogueReaderProps) {
  return (
    <div className="min-h-screen" data-ocid="epilogue.page">
      {/* Header */}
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
              "radial-gradient(ellipse 70% 100% at 50% -20%, oklch(0.72 0.12 72 / 0.12) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-gold text-xs tracking-[0.4em] uppercase font-dmsans mb-3">
              Epilogue
            </p>
            <div className="text-5xl mb-4 animate-crown-pulse">👑</div>
            <h1 className="font-playfair text-4xl sm:text-5xl font-bold gold-text-gradient mb-4">
              {epilogue.title}
            </h1>
            <p className="font-playfair italic text-gold-dim text-lg">
              For the story does not end — it begins.
            </p>
          </motion.div>

          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-gold">✦</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-12">
        {epilogue.content.map((para, i) => (
          <motion.p
            // biome-ignore lint/suspicious/noArrayIndexKey: static ordered epilogue paragraphs
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={`font-dmsans leading-relaxed mb-6 ${
              i === epilogue.content.length - 1
                ? "text-gold font-playfair text-xl italic text-center"
                : "text-cream-dim text-base sm:text-lg"
            }`}
          >
            {para}
          </motion.p>
        ))}

        {/* Final ornament */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-4 my-14"
        >
          <div className="flex items-center gap-3">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-gold text-2xl">✦</span>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold" />
          </div>
          <div className="text-4xl animate-crown-pulse">👑</div>
          <div className="flex items-center gap-3">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-gold text-2xl">✦</span>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-gold" />
          </div>
          <p className="font-playfair text-gold text-center italic text-sm max-w-xs">
            The crown is earned, not given.
          </p>
        </motion.div>

        {/* Navigation */}
        <div
          className="flex items-center justify-between gap-4 mt-8"
          data-ocid="epilogue.panel"
        >
          <button
            type="button"
            onClick={onPrev}
            className="flex items-center gap-2 px-5 py-3 border border-border hover:border-gold/40 hover:bg-card text-cream-dim hover:text-cream transition-all rounded-sm font-dmsans text-sm"
            data-ocid="epilogue.pagination_prev"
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
            Previous Chapter
          </button>

          <button
            type="button"
            onClick={onBackToContents}
            className="flex items-center gap-2 px-5 py-3 border border-gold/30 gold-gradient text-navy font-playfair font-semibold transition-all rounded-sm text-sm hover:shadow-gold"
            data-ocid="epilogue.secondary_button"
          >
            Table of Contents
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
