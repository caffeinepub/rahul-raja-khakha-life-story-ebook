import { motion } from "motion/react";

interface CoverPageProps {
  onStart: () => void;
}

export function CoverPage({ onStart }: CoverPageProps) {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-ocid="cover.page"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/rahul-raja-cover.dim_1200x900.jpg')",
        }}
      />
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/60 via-navy/75 to-navy/90" />
      {/* Radial gold glow from center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 40%, oklch(0.72 0.12 72 / 0.08) 0%, transparent 70%)",
        }}
      />

      {/* Corner ornaments */}
      <div className="absolute top-6 left-6 text-gold opacity-30 text-3xl select-none">
        ✦
      </div>
      <div className="absolute top-6 right-6 text-gold opacity-30 text-3xl select-none">
        ✦
      </div>
      <div className="absolute bottom-6 left-6 text-gold opacity-30 text-3xl select-none">
        ✦
      </div>
      <div className="absolute bottom-6 right-6 text-gold opacity-30 text-3xl select-none">
        ✦
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl mb-4 animate-crown-pulse"
        >
          👑
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
          <span className="text-gold text-xs tracking-[0.4em] uppercase font-dmsans">
            A Royal Biography
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="font-playfair text-5xl sm:text-6xl lg:text-7xl font-bold gold-text-gradient leading-tight mb-4"
        >
          Rahul Raja Khakha
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center gap-4 mb-6"
        >
          <div className="h-px w-12 bg-gold-dim" />
          <span className="text-gold text-lg">👑</span>
          <div className="h-px w-12 bg-gold-dim" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="font-playfair text-xl sm:text-2xl text-cream-dim italic mb-2"
        >
          A Story of Power, Purpose &amp; Rise
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="font-dmsans text-sm text-muted-foreground tracking-wider mb-10"
        >
          THE COMPLETE LIFE STORY · AGES 1 TO 25
        </motion.p>

        {/* Decorative divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex items-center gap-3 mb-10"
        >
          <div className="h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent" />
          <span className="text-gold-dim text-xs">✦ ✦ ✦</span>
          <div className="h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent" />
        </motion.div>

        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={onStart}
          className="gold-gradient text-navy font-playfair font-bold text-lg px-10 py-4 rounded-sm hover:shadow-glow transition-shadow cursor-pointer"
          data-ocid="cover.primary_button"
        >
          Begin Reading
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="mt-6 text-xs text-muted-foreground font-dmsans tracking-wide"
        >
          7 Chapters · 1 Epilogue · Ages 0–25
        </motion.p>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-gold-dim text-xs font-dmsans tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="w-px h-6 bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </div>
  );
}
