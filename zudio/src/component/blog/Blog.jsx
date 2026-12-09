import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ArrowUpRight,
  Clock,
  X,
  Search,
  Sparkles,
} from "lucide-react";

const BLOG_POSTS = [
  {
    id: "minimalist-layering",
    category: "Styling",
    readTime: "4 min read",
    image: "/images/blog-1.jpg",
    title: "Minimalist Layering: Building an Effortless Neutral Wardrobe",
    date: "November 24, 2026",
    author: "Zudio Editorial",
    shopLink: "/shop?category=Sweatshirts",
    shopLabel: "Shop Knitwear",
    excerpt:
      "How heavyweight ribbed knits, relaxed denim, and tonal basics create crisp everyday silhouettes without overthinking.",
    content: [
      "Great everyday dressing starts with proportion and texture rather than loud logos. Pair a structured heavyweight crewneck or ribbed knit sweater with relaxed-fit denim for an instant balanced silhouette.",
      "Stick to a grounded palette—stone, ivory, charcoal, and washed indigo—so every piece in your wardrobe mixes effortlessly from morning errands to evening plans.",
      "Finish with clean low-top footwear or a matte crossbody bag to keep the look sharp and functional.",
    ],
  },
  {
    id: "utility-streetwear",
    category: "Streetwear",
    readTime: "3 min read",
    image: "/images/blog-2.jpg",
    title: "Inside the Zudio Studio: Architectural Retail & Clean Essentials",
    date: "November 18, 2026",
    author: "Zudio Street",
    shopLink: "/shop?category=Jackets",
    shopLabel: "Shop Outerwear",
    excerpt:
      "How clean architectural spaces, neutral palettes, and structured silhouettes shape the modern Zudio collection.",
    content: [
      "Minimalist retail spaces mirror minimalist wardrobes: uncluttered, intentional, and built around tactile materials.",
      "From matte black technical windbreakers to structured twill cargos, every piece is designed to pair effortlessly across seasons.",
    ],
  },
  {
    id: "fabric-craft",
    category: "Trends",
    readTime: "5 min read",
    image: "/images/blog-3.jpg",
    title: "Fabric First: Why 240 GSM Cotton & Raw Denim Matter",
    date: "November 12, 2026",
    author: "Zudio Studio",
    shopLink: "/shop?category=Jeans",
    shopLabel: "Shop Denim",
    excerpt:
      "Understanding fabric weight, combed cotton twill, and ribbed knit construction for garments that hold their shape.",
    content: [
      "Fabric weight determines how a garment drapes on the body. Heavyweight 240–320 GSM jersey and French terry create structured, boxy silhouettes that stay crisp wash after wash.",
      "Pair raw or medium-wash indigo denim with breathable poplin shirts for effortless all-day comfort.",
    ],
  },
  {
    id: "design-process",
    category: "Streetwear",
    readTime: "3 min read",
    image: "/images/blog-4.jpg",
    title: "From Swatch to Silhouette: Designing Everyday Staples",
    date: "November 06, 2026",
    author: "Zudio Editorial",
    shopLink: "/shop?category=Tshirts",
    shopLabel: "Shop Tees",
    excerpt:
      "A closer look at how neutral fabric swatches, tailoring shears, and pattern drafting come together in our studio.",
    content: [
      "Every Zudio drop begins on the cutting table—testing weave density, seam strength, and tonal dye consistency before a single garment enters production.",
      "Focus on collar structure and clean stitching so even the simplest boxy tee reads intentional.",
    ],
  },
  {
    id: "menswear-essentials",
    category: "Styling",
    readTime: "3 min read",
    image: "/images/blog-5.jpg",
    title: "The Sharp Menswear Formula: Charcoal Layers Over Crisp White",
    date: "October 29, 2026",
    author: "Zudio Editorial",
    shopLink: "/shop?category=Men",
    shopLabel: "Shop Men",
    excerpt:
      "Three foundational pieces—a structured overshirt, crisp crew tee, and straight denim—that cover 90% of your week.",
    content: [
      "A clean dark outer layer over a crisp white crew-neck tee remains one of the most reliable combinations in menswear.",
      "Add olive utility cargo trousers or straight-fit indigo jeans for an effortless weekday-to-weekend uniform.",
    ],
  },
  {
    id: "mindful-wardrobe",
    category: "Sustainability",
    readTime: "4 min read",
    image: "/images/blog-6.jpg",
    title: "Buy Better, Wear Longer: Building a 10-Piece Capsule Wardrobe",
    date: "October 21, 2026",
    author: "Zudio Studio",
    shopLink: "/shop",
    shopLabel: "Explore All Drops",
    excerpt:
      "Why choosing durable fabrics and versatile cuts reduces clutter and elevates daily style.",
    content: [
      "A thoughtful capsule wardrobe relies on versatile staples you actually reach for—heavyweight hoodies, breathable poplin shirts, and timeless denim jackets.",
      "Invest in neutral tones and sturdy stitching so every piece works across multiple seasons.",
    ],
  },
];

const CATEGORIES = ["All", "Styling", "Streetwear", "Trends", "Sustainability"];

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [activePost, setActivePost] = useState(null);
  const navigate = useNavigate();

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCat =
      selectedCategory === "All" || post.category === selectedCategory;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const featured = BLOG_POSTS[0];

  return (
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Editorial Header */}
      <div className="border-b border-neutral-200 bg-neutral-50">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
          <nav className="flex items-center space-x-1.5 text-xs uppercase tracking-wider text-neutral-500 mb-3">
            <Link to="/" className="hover:text-black transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-black font-medium">Blog</span>
          </nav>
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Zudio Journal
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight mt-1">
            Style Notes & Editorial
          </h1>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 space-y-12">
        {/* Featured Lead Story */}
        <div
          data-cursor="READ"
          role="button"
          tabIndex={0}
          onClick={() => setActivePost(featured)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setActivePost(featured);
            }
          }}
          className="grid grid-cols-1 lg:grid-cols-12 border border-neutral-200 hover:border-black transition-colors cursor-pointer group bg-white"
        >
          <div className="lg:col-span-7 relative h-72 sm:h-96 overflow-hidden bg-neutral-100">
            <img
              src={featured.image}
              alt={featured.title}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute top-4 left-4 bg-black text-white text-[10px] uppercase tracking-[0.2em] px-3 py-1 inline-flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              Featured Story
            </span>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-neutral-500 mb-3">
                <span>{featured.category}</span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {featured.readTime}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug group-hover:underline">
                {featured.title}
              </h2>
              <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
                {featured.excerpt}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between">
              <span className="text-xs text-neutral-500">
                {featured.author} • {featured.date}
              </span>
              <span className="inline-flex items-center gap-1 text-xs uppercase tracking-wider font-semibold text-black">
                Read Article <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Filter Tabs + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-200 pb-4">
          <div className="flex overflow-x-auto pb-1 md:pb-0 gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs uppercase tracking-wider font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-black text-white border-black"
                    : "bg-white text-neutral-700 border-neutral-200 hover:border-black"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs border border-neutral-300 focus:border-black outline-none rounded-none"
            />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredPosts.length === 0 ? (
          <div className="border border-neutral-200 p-10 text-center bg-neutral-50">
            <p className="text-sm text-neutral-600">
              No articles match your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearch("");
              }}
              className="mt-4 px-5 py-2 bg-black text-white text-xs uppercase tracking-wider font-semibold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <article
                key={post.id}
                data-cursor="READ"
                role="button"
                tabIndex={0}
                onClick={() => setActivePost(post)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActivePost(post);
                  }
                }}
                className="border border-neutral-200 hover:border-black bg-white transition-colors cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-60 overflow-hidden bg-neutral-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 bg-white/95 text-black text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 border border-neutral-200">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-[11px] text-neutral-500 mb-2">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-base font-semibold text-neutral-900 leading-snug group-hover:underline">
                      {post.title}
                    </h3>
                    <p className="text-xs text-neutral-600 mt-2 line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-neutral-100">
                  <span className="text-[11px] text-neutral-500">
                    By {post.author}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs uppercase tracking-wider font-semibold text-black">
                    Read More <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4"
            onClick={() => setActivePost(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white border border-black shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
            >
              <div className="relative h-64 bg-neutral-100 flex-shrink-0">
                <img
                  src={activePost.image}
                  alt={activePost.title}
                  className="w-full h-full object-cover object-top"
                />
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  aria-label="Close article"
                  className="absolute top-3 right-3 bg-white text-black p-2 border border-black hover:bg-black hover:text-white transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-neutral-500">
                  <span>{activePost.category}</span>
                  <span>•</span>
                  <span>{activePost.date}</span>
                  <span>•</span>
                  <span>{activePost.readTime}</span>
                </div>

                <h2 className="text-2xl font-semibold tracking-tight">
                  {activePost.title}
                </h2>

                <div className="space-y-3 text-sm text-neutral-700 leading-relaxed pt-2">
                  {activePost.content.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="pt-5 border-t border-neutral-200 flex items-center justify-between gap-4">
                  <span className="text-xs text-neutral-500">
                    Written by {activePost.author}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const link = activePost.shopLink;
                      setActivePost(null);
                      navigate(link);
                    }}
                    className="inline-flex items-center gap-1.5 bg-black text-white px-5 py-2.5 text-xs uppercase tracking-wider font-semibold hover:bg-neutral-800 transition cursor-pointer"
                  >
                    {activePost.shopLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Blog;
