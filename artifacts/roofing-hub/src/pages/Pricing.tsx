import { useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import QuoteDialog from "@/components/QuoteDialog";

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

const pricingData = [
  {
    category: "IBR Roofing Sheets",
    thickness: "0.25mm",
    pricePerMeter: "$2.50",
    popular: false
  },
  {
    category: "IBR Roofing Sheets",
    thickness: "0.30mm",
    pricePerMeter: "$3.10",
    popular: true
  },
  {
    category: "IBR Roofing Sheets",
    thickness: "0.40mm",
    pricePerMeter: "$4.20",
    popular: false
  },
  {
    category: "Corrugated Sheets",
    thickness: "0.25mm",
    pricePerMeter: "$2.20",
    popular: false
  },
  {
    category: "Corrugated Sheets",
    thickness: "0.30mm",
    pricePerMeter: "$2.80",
    popular: true
  },
  {
    category: "Corrugated Sheets",
    thickness: "0.40mm",
    pricePerMeter: "$3.80",
    popular: false
  },
  {
    category: "Q-Tiles",
    thickness: "0.30mm",
    pricePerMeter: "$4.50",
    popular: false
  },
  {
    category: "Q-Tiles",
    thickness: "0.40mm",
    pricePerMeter: "$5.80",
    popular: true
  },
  {
    category: "Chromadeck",
    thickness: "0.30mm",
    pricePerMeter: "$3.80",
    popular: false
  },
  {
    category: "Chromadeck",
    thickness: "0.40mm",
    pricePerMeter: "$5.00",
    popular: true
  }
];

const included = [
  "Custom cut to your exact length",
  "Colour of your choice (Chromadeck products)",
  "Available for same-day loading",
  "Bulk order discounts available",
  "Delivery to your site can be arranged",
  "Expert measurement advice included"
];

export default function Pricing() {
  useEffect(() => {
    document.title = "Pricing | Roofing Hub Zimbabwe - Affordable Roofing Materials";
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
            <motion.p variants={fadeIn} className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Pricing</motion.p>
            <motion.h1 variants={fadeIn} className="font-heading text-4xl md:text-6xl font-bold text-white uppercase tracking-tight mb-6">
              Transparent,<br />Affordable Pricing
            </motion.h1>
            <motion.p variants={fadeIn} className="text-white/70 text-lg max-w-2xl leading-relaxed">
              Indicative prices per linear meter. All products are cut to your exact specifications. Call or WhatsApp for a precise quote on your order.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* PRICING TABLE */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-amber-50 border border-amber-200 rounded-lg px-6 py-4 mb-10 flex gap-3 items-start">
              <span className="text-amber-600 text-lg font-bold shrink-0">!</span>
              <p className="text-amber-800 text-sm leading-relaxed">
                <strong>Prices shown are indicative in USD.</strong> Final pricing depends on order quantity, thickness, length, and current steel market rates. Contact our sales team for your specific order quote.
              </p>
            </div>

            <motion.div
              className="overflow-hidden rounded-xl border border-border shadow-sm"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <table className="w-full" data-testid="table-pricing">
                <thead>
                  <tr className="bg-secondary text-secondary-foreground">
                    <th className="text-left py-4 px-6 font-heading font-bold uppercase tracking-wide text-sm">Product</th>
                    <th className="text-left py-4 px-6 font-heading font-bold uppercase tracking-wide text-sm">Thickness</th>
                    <th className="text-left py-4 px-6 font-heading font-bold uppercase tracking-wide text-sm">Price / Meter</th>
                    <th className="text-left py-4 px-6 font-heading font-bold uppercase tracking-wide text-sm hidden sm:table-cell">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {pricingData.map((item, i) => (
                    <motion.tr
                      key={i}
                      variants={fadeIn}
                      className={`border-t border-border transition-colors ${
                        item.popular ? "bg-primary/5" : i % 2 === 0 ? "bg-card" : "bg-muted/30"
                      }`}
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-foreground">{item.category}</span>
                          {item.popular && (
                            <span className="bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">Popular</span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-6 text-foreground/70 font-mono text-sm">{item.thickness}</td>
                      <td className="py-4 px-6">
                        <span className="font-heading font-bold text-xl text-primary">{item.pricePerMeter}</span>
                        <span className="text-foreground/50 text-sm ml-1">/m</span>
                      </td>
                      <td className="py-4 px-6 hidden sm:table-cell">
                        <Button asChild variant="outline" size="sm" className="font-bold uppercase tracking-wide text-xs">
                          <a href="tel:+263717171044">Quote Me</a>
                        </Button>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHATS INCLUDED + QUOTE */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-secondary uppercase tracking-tight mb-8">
                What's Included<br />in Every Order
              </h2>
              <motion.ul
                className="space-y-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
              >
                {included.map((item, i) => (
                  <motion.li key={i} variants={fadeIn} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground/80 leading-relaxed">{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            <div className="bg-secondary text-secondary-foreground p-10 rounded-2xl shadow-xl">
              <h3 className="font-heading text-2xl font-bold uppercase tracking-tight mb-4 text-white">Get Your Custom Quote</h3>
              <p className="text-secondary-foreground/70 leading-relaxed mb-8">
                Tell us your roof dimensions and we'll calculate exactly how many meters you need — and give you our best price.
              </p>
              <div className="space-y-4 mb-8">
                <QuoteDialog buttonText="Request a Free Quote" buttonSize="lg" className="w-full" />
                <Button asChild variant="outline" size="lg" className="w-full bg-transparent border-white/30 text-white hover:bg-white/10 font-bold uppercase tracking-wide">
                  <a href="tel:+263717171044" data-testid="button-pricing-call">
                    <Phone className="h-4 w-4 mr-2" />
                    Call: +263 717 171 044
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full bg-transparent border-white/30 text-white hover:bg-white/10 font-bold uppercase tracking-wide">
                  <a href="tel:+263788905660">
                    <Phone className="h-4 w-4 mr-2" />
                    Call: +263 788 905 660
                  </a>
                </Button>
              </div>
              <p className="text-secondary-foreground/50 text-sm text-center">
                Wholesale and contractor pricing available for bulk orders
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
