import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import QuoteDialog from "@/components/QuoteDialog";

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const galleryItems = [
  { title: "IBR Roofing — Residential Home, Borrowdale", category: "IBR", src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop&crop=center" },
  { title: "Corrugated Steel — Warehouse Roofing, Msasa", category: "Corrugated", src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=400&fit=crop" },
  { title: "Q-Tiles — High-End Residential, Mt Pleasant", category: "Q-Tiles", src: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=600&h=400&fit=crop" },
  { title: "Chromadeck Red — Commercial Block, Graniteside", category: "Chromadeck", src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&h=400&fit=crop" },
  { title: "IBR Charcoal — New Build, Hatfield", category: "IBR", src: "https://images.unsplash.com/photo-1571939228382-b2f2b585ce15?w=600&h=400&fit=crop" },
  { title: "Corrugated Green — Farm Building, Mazowe", category: "Corrugated", src: "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?w=600&h=400&fit=crop" },
  { title: "Q-Tiles Terracotta — Cluster Home, Avondale", category: "Q-Tiles", src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop" },
  { title: "IBR Blue — Industrial Unit, Workington", category: "IBR", src: "https://images.unsplash.com/photo-1467533003447-e295ff1b0435?w=600&h=400&fit=crop" },
  { title: "Chromadeck White — Estate Home, Borrowdale Brook", category: "Chromadeck", src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop" },
];

const categories = ["All", "IBR", "Corrugated", "Q-Tiles", "Chromadeck"];

export default function Gallery() {
  useEffect(() => {
    document.title = "Project Gallery | Roofing Hub Zimbabwe - Roofing Projects";
  }, []);

  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="w-full">
      {/* PAGE HEADER */}
      <section className="bg-secondary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)", backgroundSize: "12px 12px" }}></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeIn} className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Gallery</motion.p>
            <motion.h1 variants={fadeIn} className="font-heading text-4xl md:text-6xl font-bold text-white uppercase tracking-tight mb-6">
              Our Completed<br />Projects
            </motion.h1>
            <motion.p variants={fadeIn} className="text-white/70 text-lg max-w-2xl leading-relaxed">
              A selection of residential and commercial roofing projects completed using Roofing Hub materials across Zimbabwe.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-3 justify-center mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full font-bold text-sm uppercase tracking-wide transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-foreground/70 hover:bg-muted/80 border border-border"
                }`}
                data-testid={`button-filter-${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            layout
            initial="hidden"
            animate="visible"
            variants={stagger}
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeIn}
                layout
                className="group relative overflow-hidden rounded-xl shadow-md cursor-pointer"
                data-testid={`card-gallery-${i}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="text-primary text-xs font-bold uppercase tracking-widest mb-2">{item.category}</span>
                  <p className="text-white font-bold text-lg leading-tight">{item.title}</p>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="bg-secondary/80 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">{item.category}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-secondary uppercase tracking-tight mb-6">
            Ready to start your project?
          </h2>
          <p className="text-foreground/70 text-lg max-w-xl mx-auto mb-10">
            Join hundreds of homeowners and builders across Zimbabwe who trust Roofing Hub for their roofing materials.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <QuoteDialog buttonText="Get a Free Quote" buttonSize="lg" />
            <a
              href="https://wa.me/263717171044"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#25D366] text-white font-bold uppercase tracking-wide rounded-md hover:bg-[#1ebe5d] transition-colors"
              data-testid="button-gallery-whatsapp"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
