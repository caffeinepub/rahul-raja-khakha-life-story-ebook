import {
  BadgeCheck,
  Bell,
  Compass,
  Film,
  Grid3X3,
  Heart,
  Home,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Search,
  Tag,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const PHOTO_1 =
  "/assets/file_0000000050c471faa05a84867052bbdd-019d620e-2575-717b-b98e-8241d03f34e4.png";
const PHOTO_2 =
  "/assets/file_000000003cb872089fda7a2b5f592d25-019d620e-2644-769f-88cf-daa6be0cd7c1.png";
const PHOTO_3 =
  "/assets/file_00000000b16472089d8eb028008a9dfb-019d620e-28f6-7175-9985-eac404a8cd2e.png";
const PHOTO_4 =
  "/assets/file_00000000678c71fab82423dfc5a19212-019d620e-2ec5-73de-9b62-9e4d8344494b.png";
const PHOTO_5 =
  "/assets/file_00000000d9587208a4c3d29bd960de8e-019d620e-30d9-77eb-b448-ce01966ff3e4.png";

const POSTS = [
  {
    id: 1,
    src: PHOTO_1,
    likes: "28.4K",
    alt: "Rahul Raja Khakha - Photo 1",
  },
  {
    id: 2,
    src: PHOTO_2,
    likes: "31.2K",
    alt: "Rahul Raja Khakha - Photo 2",
  },
  {
    id: 3,
    src: PHOTO_3,
    likes: "45.7K",
    alt: "Rahul Raja Khakha - Photo 3",
  },
  {
    id: 4,
    src: PHOTO_4,
    likes: "22.1K",
    alt: "Rahul Raja Khakha - Photo 4",
  },
  {
    id: 5,
    src: PHOTO_5,
    likes: "38.9K",
    alt: "Rahul Raja Khakha - Photo 5",
  },
];

const HIGHLIGHTS = [
  { id: 1, label: "LIFESTYLE", icon: "\u2728" },
  { id: 2, label: "TRAVEL", icon: "\u2708\ufe0f" },
  { id: 3, label: "EVENTS", icon: "\ud83c\udfa4" },
  { id: 4, label: "ADVENTURES", icon: "\ud83c\udfd4\ufe0f" },
  { id: 5, label: "BEHIND SCENES", icon: "\ud83c\udfac" },
];

type Tab = "posts" | "reels" | "tagged";

function App() {
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("posts");
  const [hoveredPost, setHoveredPost] = useState<number | null>(null);
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());

  const toggleLike = (postId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(postId)) next.delete(postId);
      else next.add(postId);
      return next;
    });
  };

  return (
    <div
      className="min-h-screen"
      style={{
        background: "linear-gradient(180deg, #0F1115 0%, #1A1D23 100%)",
      }}
    >
      {/* TOP NAV */}
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          background: "rgba(15,17,21,0.95)",
          backdropFilter: "blur(12px)",
          borderColor: "#2A2F37",
        }}
        data-ocid="nav.panel"
      >
        <div className="max-w-[1050px] mx-auto px-4 h-14 flex items-center gap-4">
          {/* Wordmark */}
          <div className="flex-shrink-0">
            <span
              className="font-playfair text-2xl leading-none"
              style={{
                background: "linear-gradient(135deg, #D4AF37, #B9871E)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Instagram
            </span>
          </div>

          {/* Search */}
          <div className="flex-1 max-w-xs mx-auto hidden sm:block">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                style={{ color: "#A9AFB8" }}
              />
              <input
                type="text"
                placeholder="Search"
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg outline-none transition-all"
                style={{
                  background: "#161A20",
                  border: "1px solid #2A2F37",
                  color: "#EDEFF2",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#D4AF37";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "#2A2F37";
                }}
                data-ocid="nav.search_input"
              />
            </div>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-1 sm:gap-2 ml-auto">
            <NavIconBtn
              icon={<Home className="w-6 h-6" />}
              label="Home"
              ocid="nav.home_button"
            />
            <NavIconBtn
              icon={
                <div className="relative">
                  <MessageCircle className="w-6 h-6" />
                  <span
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center"
                    style={{ background: "#D4AF37", color: "#121418" }}
                  >
                    3
                  </span>
                </div>
              }
              label="Messages"
              ocid="nav.messages_button"
            />
            <NavIconBtn
              icon={<Compass className="w-6 h-6" />}
              label="Explore"
              ocid="nav.explore_button"
            />
            <NavIconBtn
              icon={<Bell className="w-6 h-6" />}
              label="Notifications"
              ocid="nav.notifications_button"
            />
            <button
              type="button"
              aria-label="Profile"
              className="w-8 h-8 rounded-full overflow-hidden transition-all"
              style={{ outline: "2px solid #D4AF37", outlineOffset: "2px" }}
              data-ocid="nav.profile_button"
            >
              <img
                src={PHOTO_1}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-[1050px] mx-auto px-4 pb-16">
        {/* PROFILE HEADER */}
        <section className="pt-8 pb-6" data-ocid="profile.section">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-10">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div
                className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full p-[3px]"
                style={{
                  background:
                    "linear-gradient(135deg, #D4AF37, #8E6B1F, #D4AF37)",
                  boxShadow:
                    "0 0 30px rgba(212,175,55,0.5), 0 0 60px rgba(212,175,55,0.2)",
                }}
              >
                <div
                  className="w-full h-full rounded-full overflow-hidden"
                  style={{ border: "3px solid #0F1115" }}
                >
                  <img
                    src={PHOTO_1}
                    alt="Rahul Raja Khakha"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center sm:text-left">
              {/* Username Row */}
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <h1
                    className="text-xl sm:text-2xl font-semibold"
                    style={{ color: "#EDEFF2" }}
                  >
                    rahulrajakha
                  </h1>
                  <BadgeCheck
                    className="w-5 h-5 flex-shrink-0"
                    style={{
                      color: "#1DA1F2",
                      fill: "#1DA1F2",
                      stroke: "white",
                      strokeWidth: 2,
                    }}
                    aria-label="Verified"
                    data-ocid="profile.verified_badge"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setIsFollowing((v) => !v)}
                    className="px-6 py-1.5 rounded-lg text-sm font-semibold transition-all"
                    style={{
                      background: isFollowing
                        ? "#2A2F37"
                        : "linear-gradient(135deg, #D4AF37, #B9871E)",
                      color: isFollowing ? "#EDEFF2" : "#121418",
                      border: isFollowing ? "1px solid #3A3F47" : "none",
                    }}
                    data-ocid="profile.follow_button"
                  >
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={isFollowing ? "following" : "follow"}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.15 }}
                      >
                        {isFollowing ? "Following" : "Follow"}
                      </motion.span>
                    </AnimatePresence>
                  </motion.button>
                  <button
                    type="button"
                    className="px-6 py-1.5 rounded-lg text-sm font-semibold transition-all"
                    style={{
                      background: "#2A2F37",
                      color: "#EDEFF2",
                      border: "1px solid #3A3F47",
                    }}
                    data-ocid="profile.message_button"
                  >
                    Message
                  </button>
                  <button
                    type="button"
                    className="p-1.5 rounded-lg transition-all"
                    style={{ background: "#2A2F37", color: "#EDEFF2" }}
                    aria-label="More options"
                    data-ocid="profile.more_button"
                  >
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Stats Row */}
              <div
                className="flex justify-center sm:justify-start gap-6 sm:gap-8 mb-4"
                data-ocid="profile.stats.row"
              >
                <StatItem value="5" label="Posts" />
                <StatItem value="1M" label="Followers" highlight />
                <StatItem value="523" label="Following" />
              </div>

              {/* Bio */}
              <div className="space-y-0.5 text-sm">
                <p className="font-semibold" style={{ color: "#EDEFF2" }}>
                  Rahul Raja Khakha
                </p>
                <p style={{ color: "#A9AFB8" }}>
                  \ud83d\udc51 Entrepreneur &amp; Influencer
                </p>
                <p style={{ color: "#A9AFB8" }}>
                  \ud83c\udf0d Traveler | Motivator | Dreamer
                </p>
                <p style={{ color: "#A9AFB8" }}>
                  \ud83d\udcbc Business | Luxury Lifestyle
                </p>
                <a
                  href="https://rahulrajakha.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 w-fit mx-auto sm:mx-0 mt-1 text-sm font-semibold transition-opacity hover:opacity-70"
                  style={{ color: "#D4AF37" }}
                  data-ocid="profile.website_link"
                >
                  \ud83d\udd17 rahulrajakha.com
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* STORY HIGHLIGHTS */}
        <section className="py-4" data-ocid="profile.highlights.row">
          <div className="flex gap-4 overflow-x-auto pb-2">
            {/* Add highlight */}
            <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
                style={{ background: "#1A1D23", border: "1px dashed #3A3F47" }}
              >
                <Plus className="w-6 h-6" style={{ color: "#A9AFB8" }} />
              </div>
              <span
                className="text-[10px] uppercase tracking-wide"
                style={{ color: "#A9AFB8" }}
              >
                New
              </span>
            </div>
            {HIGHLIGHTS.map((h, i) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer group"
                data-ocid={`profile.highlights.item.${i + 1}`}
              >
                <div
                  className="w-16 h-16 rounded-full p-[2px] transition-transform group-hover:scale-105"
                  style={{
                    background:
                      "linear-gradient(135deg, #D4AF37, #8E6B1F, #D4AF37)",
                    boxShadow: "0 0 12px rgba(212,175,55,0.35)",
                  }}
                >
                  <div
                    className="w-full h-full rounded-full overflow-hidden"
                    style={{
                      border: "2px solid #0F1115",
                    }}
                  >
                    <img
                      src={POSTS[i % POSTS.length].src}
                      alt={h.label}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <span
                  className="text-[10px] uppercase tracking-wide text-center max-w-[68px] leading-tight"
                  style={{ color: "#A9AFB8" }}
                >
                  {h.label}
                </span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* DIVIDER */}
        <div style={{ borderTop: "1px solid #2A2F37", marginTop: "4px" }} />

        {/* CONTENT TABS */}
        <div className="flex" data-ocid="profile.tabs.row">
          {[
            {
              id: "posts" as Tab,
              label: "POSTS",
              icon: <Grid3X3 className="w-4 h-4" />,
            },
            {
              id: "reels" as Tab,
              label: "REELS",
              icon: <Film className="w-4 h-4" />,
            },
            {
              id: "tagged" as Tab,
              label: "TAGGED",
              icon: <Tag className="w-4 h-4" />,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className="flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-semibold uppercase tracking-widest transition-all relative"
              style={{
                color: activeTab === tab.id ? "#D4AF37" : "#A9AFB8",
                borderBottom:
                  activeTab === tab.id
                    ? "2px solid #D4AF37"
                    : "2px solid transparent",
              }}
              data-ocid={`profile.${tab.id}.tab`}
            >
              {tab.icon}
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* POST GRID */}
        <AnimatePresence mode="wait">
          {activeTab === "posts" && (
            <motion.div
              key="posts-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="grid grid-cols-3 gap-0.5 sm:gap-1 mt-0.5">
                {POSTS.map((post, i) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="relative aspect-square overflow-hidden cursor-pointer group"
                    onMouseEnter={() => setHoveredPost(post.id)}
                    onMouseLeave={() => setHoveredPost(null)}
                    data-ocid={`post.item.${i + 1}`}
                  >
                    <img
                      src={post.src}
                      alt={post.alt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <AnimatePresence>
                      {hoveredPost === post.id && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.15 }}
                          className="absolute inset-0 flex items-end p-3"
                          style={{
                            background:
                              "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)",
                          }}
                        >
                          <button
                            type="button"
                            onClick={(e) => toggleLike(post.id, e)}
                            className="flex items-center gap-1.5 transition-transform hover:scale-110"
                            data-ocid={`post.like_button.${i + 1}`}
                          >
                            <Heart
                              className="w-5 h-5"
                              style={{
                                color: likedPosts.has(post.id)
                                  ? "#D4AF37"
                                  : "#EDEFF2",
                                fill: likedPosts.has(post.id)
                                  ? "#D4AF37"
                                  : "none",
                              }}
                            />
                            <span
                              className="text-sm font-semibold"
                              style={{
                                color: "#EDEFF2",
                                textShadow: "0 1px 3px rgba(0,0,0,0.8)",
                              }}
                            >
                              {post.likes}
                            </span>
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
          {activeTab === "reels" && (
            <motion.div
              key="reels-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-20 flex flex-col items-center gap-4"
              data-ocid="reels.empty_state"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ border: "2px solid #D4AF37" }}
              >
                <Film className="w-7 h-7" style={{ color: "#D4AF37" }} />
              </div>
              <p className="text-lg font-semibold" style={{ color: "#EDEFF2" }}>
                No Reels Yet
              </p>
              <p className="text-sm" style={{ color: "#A9AFB8" }}>
                Reels will appear here
              </p>
            </motion.div>
          )}
          {activeTab === "tagged" && (
            <motion.div
              key="tagged-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-20 flex flex-col items-center gap-4"
              data-ocid="tagged.empty_state"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ border: "2px solid #D4AF37" }}
              >
                <Tag className="w-7 h-7" style={{ color: "#D4AF37" }} />
              </div>
              <p className="text-lg font-semibold" style={{ color: "#EDEFF2" }}>
                No Tagged Posts
              </p>
              <p className="text-sm" style={{ color: "#A9AFB8" }}>
                Photos and videos you&apos;re tagged in will appear here
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer
        className="py-6 text-center"
        style={{ borderTop: "1px solid #2A2F37" }}
      >
        <p className="text-xs" style={{ color: "#A9AFB8" }}>
          &copy; {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-opacity hover:opacity-70"
            style={{ color: "#D4AF37" }}
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}

function StatItem({
  value,
  label,
  highlight = false,
}: {
  value: string;
  label: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-col items-center sm:items-start">
      <span
        className="text-base font-bold"
        style={{ color: highlight ? "#D4AF37" : "#EDEFF2" }}
      >
        {value}
      </span>
      <span className="text-xs" style={{ color: "#A9AFB8" }}>
        {label}
      </span>
    </div>
  );
}

function NavIconBtn({
  icon,
  label,
  ocid,
}: {
  icon: React.ReactNode;
  label: string;
  ocid: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className="p-2 rounded-lg transition-colors hover:bg-white/5"
      style={{ color: "#EDEFF2" }}
      data-ocid={ocid}
    >
      {icon}
    </button>
  );
}

export default App;
