import { useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import QuoteDialog from "@/components/QuoteDialog";

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const products = [
  {
    id: "ibr",
    name: "IBR Roofing Sheets",
    tagline: "The contractor's first choice",
    description: "Inverted Box Rib (IBR) is the most popular industrial and residential roofing profile in Zimbabwe. The wide ribs provide exceptional strength across wide spans, making it ideal for low-pitched roofs on warehouses, houses, and commercial buildings.",
    features: [
      "Span up to 1.5m between purlins",
      "Available in 0.25mm – 0.47mm thickness",
      "Lengths cut to order (up to 12m)",
      "Galvanised or pre-painted Chromadeck finish",
      "Suitable for roof pitches from 3 degrees",
      "Effective cover width: 686mm"
    ],
    colors: ["Zincalume", "Chromadeck White", "Chromadeck Charcoal", "Chromadeck Red", "Chromadeck Green", "Chromadeck Blue"],
    priceFrom: "From USD $2.50/m"
  },
  {
    id: "corrugated",
    name: "Corrugated Sheets",
    tagline: "Classic strength, unbeatable value",
    description: "The iconic S-rib corrugated profile has been trusted on African rooftops for generations. Lightweight yet sturdy, it offers excellent rain runoff and is the most cost-effective option for residential projects and smaller structures.",
    features: [
      "Traditional 76mm corrugation pitch",
      "Available in 0.25mm – 0.4mm thickness",
      "Custom lengths available on request",
      "Galvanised or pre-painted finish",
      "Effective cover width: 762mm",
      "Ideal for roof pitches of 5 degrees and above"
    ],
    colors: ["Zincalume", "Chromadeck White", "Chromadeck Charcoal", "Chromadeck Red", "Chromadeck Green"],
    priceFrom: "From USD $2.20/m"
  },
  {
    id: "qtiles",
    name: "Q-Tiles",
    tagline: "The look of tiles, the strength of steel",
    description: "Q-Tiles give your roof the prestigious appearance of clay or concrete tiles with none of the associated weight or cost. Engineered for Zimbabwe's climate, they interlock securely for superior weather resistance on residential and high-end commercial builds.",
    features: [
      "Realistic pressed tile profile",
      "Up to 20-year paint warranty",
      "Lightweight — reduces structural load",
      "Pre-painted Chromadeck steel base",
      "Superior interlocking design",
      "Effective cover width: 820mm"
    ],
    colors: ["Terracotta", "Charcoal Grey", "Slate Blue", "Forest Green", "Sand", "Classic Red"],
    priceFrom: "From USD $4.50/m"
  },
  {
    id: "chromadeck",
    name: "Chromadeck Roofing",
    tagline: "Premium pre-painted protection",
    description: "Chromadeck is a high-performance pre-painted galvanised steel sheet manufactured with a specially formulated paint system engineered for extreme UV exposure and tropical weather conditions. The result is a roof that stays looking sharp for decades.",
    features: [
      "Available in IBR, Corrugated, and Q-Tile profiles",
      "Up to 20-year paint warranty",
      "Superior UV and corrosion resistance",
      "12+ standard colour options available",
      "SABS-compliant coating system",
      "Suitable for all roof pitches"
    ],
    colors: ["White", "Charcoal", "Beige", "Red Oxide", "Bottle Green", "Royal Blue", "Terracotta", "Sandstone"],
    priceFrom: "From USD $3.80/m"
  }
];

export default function Products() {
  useEffect(() => {
    document.title = "Products | Roofing Hub Zimbabwe - IBR, Corrugated, Q-Tiles, Chromadeck";
  }, []);

  return (
    <div className="w-full">
      {/* PAGE HEADER */}
      <section className="bg-secondary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)", backgroundSize: "12px 12px" }}></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeIn} className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Our Products</motion.p>
            <motion.h1 variants={fadeIn} className="font-heading text-4xl md:text-6xl font-bold text-white uppercase tracking-tight mb-6">
              Premium Roofing<br />Materials
            </motion.h1>
            <motion.p variants={fadeIn} className="text-white/70 text-lg max-w-2xl leading-relaxed">
              Four product categories. Multiple profiles, thicknesses, and colours. All cut to your exact specification at our Graniteside factory.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* PRODUCTS LIST */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6 space-y-24">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              id={product.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-start ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              variants={stagger}
            >
              {/* Content */}
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <motion.span variants={fadeIn} className="inline-block text-primary font-bold tracking-widest uppercase text-sm mb-3">{product.tagline}</motion.span>
                <motion.h2 variants={fadeIn} className="font-heading text-3xl md:text-5xl font-bold text-secondary uppercase tracking-tight mb-4">
                  {product.name}
                </motion.h2>
                <motion.p variants={fadeIn} className="text-foreground/70 text-lg leading-relaxed mb-8">
                  {product.description}
                </motion.p>

                <motion.div variants={fadeIn} className="mb-8">
                  <h3 className="font-bold uppercase tracking-wide text-sm text-foreground/60 mb-4">Key Features</h3>
                  <ul className="space-y-3">
                    {product.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <span className="text-foreground/80">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div variants={fadeIn} className="mb-8">
                  <h3 className="font-bold uppercase tracking-wide text-sm text-foreground/60 mb-4">Available Colours</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color, j) => (
                      <span key={j} className="px-3 py-1 bg-muted border border-border rounded-full text-sm font-medium text-foreground/80">
                        {color}
                      </span>
                    ))}
                  </div>
                </motion.div>

                <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <div className="bg-primary/10 border border-primary/20 px-5 py-3 rounded-lg">
                    <p className="text-primary font-heading font-bold text-xl">{product.priceFrom}</p>
                  </div>
                  <QuoteDialog buttonText="Get a Quote" buttonSize="lg" />
                </motion.div>
              </div>

              {/* Visual Panel */}
              <motion.div variants={fadeIn} className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="bg-secondary rounded-2xl p-10 h-full min-h-[320px] flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "repeating-linear-gradient(90deg, white 0, white 1px, transparent 0, transparent 40px)", backgroundSize: "40px 100%" }}></div>
                  <div className="text-center relative z-10">
                    <div className="text-primary font-heading font-bold text-8xl mb-4 opacity-20 leading-none uppercase">
                      {product.name.split(" ")[0]}
                    </div>
                    <p className="text-white/60 font-bold tracking-widest uppercase text-sm">{product.tagline}</p>
                    <div className="mt-8 flex gap-4 justify-center">
                      <Button asChild variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 font-bold uppercase tracking-wide">
                        <a href="tel:+263717171044" data-testid={`button-call-${product.id}`}>Call for Price</a>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white uppercase tracking-tight mb-6">
            Not sure what you need?
          </h2>
          <p className="text-white/80 text-lg max-w-xl mx-auto mb-10">
            Our sales team will help you choose the right profile and thickness for your roof design. Call us or send us a plan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <QuoteDialog buttonText="Get a Free Quote" buttonSize="lg" className="bg-white text-secondary hover:bg-white/90" />
            <Button asChild variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 font-bold uppercase tracking-wide">
              <a href="tel:+263717171044">Call: 0717 171 044</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
