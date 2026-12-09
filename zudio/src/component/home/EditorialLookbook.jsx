import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowUpRight, Layers, Sparkles, X, ShoppingBag } from "lucide-react";
import { getProducts } from "../../mongo/productServices";
import { useCartDrawer } from "../shared/CartDrawerContext";

const LOOKBOOK_CHAPTERS = [
  {
    id: "studio",
    num: "01",
    label: "Studio Minimalism",
    title: "Relaxed Knitwear & Tailored Layers",
    description:
      "Neutral ribbed knits and structured denim built for effortless day-to-evening layering.",
    image: "/images/hero-1.jpg",
    hotspots: [
      {
        x: "38%",
        y: "42%",
        title: "Beige Ribbed Knit Sweater",
        price: 899,
        query: "Beige Ribbed Knit Sweater",
      },
      {
        x: "64%",
        y: "38%",
        title: "Classic Washed Denim Jacket",
        price: 1499,
        query: "Classic Washed Denim Jacket",
      },
    ],
  },
  {
    id: "utility",
    num: "02",
    label: "Urban Utility",
    title: "Structured Overshirts & Boxy Tees",
    description:
      "240 GSM combed cotton tees paired with crisp utility overshirts and wide-leg silhouettes.",
    image: "/images/hero-2.jpg",
    hotspots: [
      {
        x: "35%",
        y: "44%",
        title: "Olive Utility Overshirt & Cargo Drop",
        price: 1199,
        query: "Olive Utility",
      },
      {
        x: "62%",
        y: "48%",
        title: "Minimalist Geometric Boxy Tee",
        price: 399,
        query: "Boxy Tee",
      },
    ],
  },
  {
    id: "evening",
    num: "03",
    label: "Tailored Edit",
    title: "Ivory Linen & Structured Carry",
    description:
      "Clean architectural lines with matte hardware accessories for modern city dressing.",
    image: "/images/col-women.jpg",
    hotspots: [
      {
        x: "48%",
        y: "38%",
        title: "Tailored Ivory Linen Overshirt",
        price: 999,
        query: "Ivory Linen",
      },
      {
        x: "56%",
        y: "64%",
        title: "Structured Buckle Crossbody Bag",
        price: 799,
        query: "Crossbody Bag",
      },
    ],
  },
];

const EditorialLookbook = () => {
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(0);
  const [studioOpen, setStudioOpen] = useState(false);
  const [inventory, setInventory] = useState([]);
  const [selectedTop, setSelectedTop] = useState(null);
  const [selectedLayer, setSelectedLayer] = useState(null);
  const [selectedBag, setSelectedBag] = useState(null);
  const [addingLook, setAddingLook] = useState(false);

  const navigate = useNavigate();
  const { addQuickItem } = useCartDrawer();

  const chapter = LOOKBOOK_CHAPTERS[activeChapter];

  useEffect(() => {
    if (!studioOpen || inventory.length > 0) return;
    getProducts(1, 20)
      .then((data) => {
        const list = data?.products || [];
        setInventory(list);
        const tops = list.filter((p) =>
          ["Tshirts", "Sweatshirts", "Men", "Women"].includes(p.category)
        );
        const layers = list.filter((p) =>
          ["Jackets", "Hoodies"].includes(p.category)
        );
        const bags = list.filter((p) => p.category === "Bags");
        setSelectedTop(tops[0] || list[0] || null);
        setSelectedLayer(layers[0] || list[1] || null);
        setSelectedBag(bags[0] || list[2] || null);
      })
      .catch(() => {});
  }, [studioOpen, inventory.length]);

  const topsList = inventory.filter((p) =>
    ["Tshirts", "Sweatshirts", "Men", "Women"].includes(p.category)
  );
  const layersList = inventory.filter((p) =>
    ["Jackets", "Hoodies"].includes(p.category)
  );
  const bagsList = inventory.filter((p) => p.category === "Bags");

  const outfitTotal =
    (selectedTop?.price || 0) +
    (selectedLayer?.price || 0) +
    (selectedBag?.price || 0);

  const handleAddCompleteLook = async () => {
    const picks = [selectedTop, selectedLayer, selectedBag].filter(Boolean);
    if (picks.length === 0) return;
    setAddingLook(true);
    for (const p of picks) {
      const ok = await addQuickItem(p._id, 1, p.name);
      if (!ok) break;
    }
    setAddingLook(false);
    setStudioOpen(false);
  };

  return (
    <section className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 border-t border-neutral-200">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">
            Interactive Lookbook
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mt-1">
            Shop the Look
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setStudioOpen(true)}
          className="inline-flex items-center gap-2 bg-black text-white px-5 py-3 text-xs uppercase tracking-wider font-semibold hover:bg-neutral-800 transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Sparkles className="w-4 h-4" />
          Style Studio: Mix & Match
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Pinned Lookbook Canvas with Hotspot Pins */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div
            data-cursor="EXPLORE"
            className="relative aspect-[4/3] sm:aspect-[16/11] bg-neutral-100 overflow-hidden border border-neutral-200"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={chapter.image}
                src={chapter.image}
                alt={chapter.title}
                initial={{ opacity: 0.4, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.45 }}
                className="w-full h-full object-cover object-top"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

            {/* Interactive Hotspot Pins */}
            {chapter.hotspots.map((spot, idx) => {
              const isSelected = activeHotspot === idx;
              return (
                <div
                  key={spot.title}
                  style={{ left: spot.x, top: spot.y }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                >
                  <button
                    type="button"
                    onClick={() => setActiveHotspot(idx)}
                    aria-label={`Inspect ${spot.title}`}
                    className={`w-8 h-8 flex items-center justify-center border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-black text-white border-white scale-110"
                        : "bg-white/95 text-black border-black/20 hover:scale-110"
                    }`}
                  >
                    <Plus
                      className={`w-4 h-4 transition-transform ${
                        isSelected ? "rotate-45" : ""
                      }`}
                    />
                  </button>

                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 w-52 bg-white border border-black p-3 shadow-xl text-left"
                    >
                      <p className="text-[10px] uppercase tracking-wider text-neutral-500">
                        Featured Piece
                      </p>
                      <p className="text-xs font-semibold text-neutral-900 mt-0.5 leading-snug">
                        {spot.title}
                      </p>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-neutral-100">
                        <span className="text-xs font-bold">
                          ₹{spot.price.toLocaleString("en-IN")}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            navigate(
                              `/shop?query=${encodeURIComponent(spot.query)}`
                            )
                          }
                          className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-semibold text-black hover:underline cursor-pointer"
                        >
                          Shop <ArrowUpRight className="w-3 h-3" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              );
            })}

            <div className="absolute bottom-4 left-4 text-white z-10 pointer-events-none">
              <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-300 font-mono">
                {chapter.num} / {chapter.label}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Interactive Lookbook Chapters */}
        <div className="lg:col-span-5 space-y-3">
          {LOOKBOOK_CHAPTERS.map((item, idx) => {
            const active = activeChapter === idx;
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  setActiveChapter(idx);
                  setActiveHotspot(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveChapter(idx);
                    setActiveHotspot(0);
                  }
                }}
                className={`p-5 border transition-all cursor-pointer ${
                  active
                    ? "border-black bg-neutral-50"
                    : "border-neutral-200 bg-white hover:border-neutral-400"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500">
                    {item.num} — {item.label}
                  </span>
                  <Layers
                    className={`w-4 h-4 ${
                      active ? "text-black" : "text-neutral-300"
                    }`}
                  />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-600 mt-1.5 leading-relaxed">
                  {item.description}
                </p>

                {active && (
                  <div className="mt-4 pt-3 border-t border-neutral-200 flex flex-wrap gap-2">
                    {item.hotspots.map((spot) => (
                      <button
                        key={spot.title}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(
                            `/shop?query=${encodeURIComponent(spot.query)}`
                          );
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-neutral-300 hover:border-black text-xs font-medium transition cursor-pointer"
                      >
                        {spot.title} — ₹{spot.price.toLocaleString("en-IN")}
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Style Studio: Mix & Match Modal */}
      <AnimatePresence>
        {studioOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4"
            onClick={() => setStudioOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-white border border-black shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    Zudio Style Studio
                  </p>
                  <h3 className="text-lg font-semibold">
                    Mix & Match Complete Outfit
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setStudioOpen(false)}
                  className="p-2 hover:bg-neutral-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  {
                    slot: "1. Base / Top",
                    list: topsList.length ? topsList : inventory,
                    selected: selectedTop,
                    setSelected: setSelectedTop,
                  },
                  {
                    slot: "2. Outer Layer",
                    list: layersList.length ? layersList : inventory,
                    selected: selectedLayer,
                    setSelected: setSelectedLayer,
                  },
                  {
                    slot: "3. Carry / Accent",
                    list: bagsList.length ? bagsList : inventory,
                    selected: selectedBag,
                    setSelected: setSelectedBag,
                  },
                ].map((col) => (
                  <div
                    key={col.slot}
                    className="border border-neutral-200 p-3 flex flex-col justify-between bg-neutral-50"
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-wider font-semibold text-neutral-600 mb-2">
                        {col.slot}
                      </p>
                      {col.selected ? (
                        <>
                          <div className="aspect-[4/5] bg-white border border-neutral-200 overflow-hidden mb-3">
                            <img
                              src={
                                col.selected.images?.[0] ||
                                "/images/prod-hoodie.jpg"
                              }
                              alt={col.selected.name}
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <p className="text-sm font-medium truncate">
                            {col.selected.name}
                          </p>
                          <p className="text-xs font-bold mt-0.5">
                            ₹{Number(col.selected.price).toLocaleString("en-IN")}
                          </p>
                        </>
                      ) : (
                        <div className="aspect-[4/5] bg-neutral-200 animate-pulse" />
                      )}
                    </div>

                    <select
                      value={col.selected?._id || ""}
                      onChange={(e) => {
                        const found = col.list.find(
                          (item) => item._id === e.target.value
                        );
                        if (found) col.setSelected(found);
                      }}
                      className="mt-3 w-full border border-neutral-300 bg-white px-2.5 py-2 text-xs outline-none focus:border-black"
                    >
                      {col.list.map((p) => (
                        <option key={p._id} value={p._id}>
                          {p.name} (₹{p.price})
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              <div className="px-6 py-4 border-t border-neutral-200 bg-neutral-50 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-neutral-500">
                    Complete Look Total
                  </p>
                  <p className="text-xl font-bold">
                    ₹{outfitTotal.toLocaleString("en-IN")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddCompleteLook}
                  disabled={addingLook || outfitTotal === 0}
                  className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 text-xs uppercase tracking-wider font-semibold hover:bg-neutral-800 transition cursor-pointer disabled:opacity-50"
                >
                  <ShoppingBag className="w-4 h-4" />
                  {addingLook ? "Adding Look..." : "Add Complete Look to Bag"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default EditorialLookbook;
