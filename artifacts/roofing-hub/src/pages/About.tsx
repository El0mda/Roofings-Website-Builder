import { useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Target, Users, Award, Building2 } from "lucide-react";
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

export default function About() {
  useEffect(() => {
    document.title = "About Us | Roofing Hub Zimbabwe - Trusted Roofing Supplier";
  }, []);

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      desc: "To provide every Zimbabwean homeowner and builder with access to durable, affordable roofing materials — direct from our factory in Graniteside, Harare."
    },
    {
      icon: Users,
      title: "Who We Serve",
      desc: "We work with homeowners, small-scale builders, large construction companies, and developers across Harare and nationwide."
    },
    {
      icon: Award,
      title: "Our Standards",
      desc: "Every sheet we produce meets strict quality controls. Our Chromadeck coatings carry up to a 20-year paint warranty backed by the manufacturer."
    },
    {
      icon: Building2,
      title: "Local Manufacturing",
      desc: "We manufacture and stock materials right here at our Graniteside facility, so we can offer factory-direct prices with no middlemen."
    }
  ];

  const reasons = [
    "Factory-direct pricing — no broker or middleman markups",
    "Full range of profiles: IBR, Corrugated, Q-Tiles, Chromadeck",
    "Available in 0.25mm, 0.3mm, 0.35mm, and 0.4mm+ thicknesses",
    "Wide colour selection including zincalume and pre-painted options",
    "Bulk order discounts for contractors and developers",
    "Delivery available to sites across Harare and surrounding areas",
    "Up to 20-year paint warranty on Chromadeck products",
    "Expert advice from our experienced sales team"
  ];

  return (
    <div className="w-full">
      {/* PAGE HEADER */}
      <section className="bg-secondary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)", backgroundSize: "12px 12px" }}></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeIn} className="text-primary font-bold tracking-widest uppercase text-sm mb-3">About Us</motion.p>
            <motion.h1 variants={fadeIn} className="font-heading text-4xl md:text-6xl font-bold text-white uppercase tracking-tight mb-6">
              Zimbabwe's Trusted<br />Roofing Supplier
            </motion.h1>
            <motion.p variants={fadeIn} className="text-white/70 text-lg max-w-2xl leading-relaxed">
              Roofing Hub Zimbabwe Pvt Ltd has been supplying and manufacturing quality steel roofing materials to builders and homeowners across Zimbabwe from our Graniteside base in Harare.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* COMPANY OVERVIEW */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.h2 variants={fadeIn} className="font-heading text-3xl md:text-5xl font-bold text-secondary uppercase tracking-tight mb-6">
                Built on Quality.<br /><span className="text-primary">Driven by Value.</span>
              </motion.h2>
              <motion.p variants={fadeIn} className="text-foreground/70 text-lg leading-relaxed mb-6">
                Roofing Hub Zimbabwe was founded with a single purpose: to make high-quality roofing affordable for every Zimbabwean. As a manufacturer and direct supplier, we eliminate the layers of resellers that inflate prices and erode quality control.
              </motion.p>
              <motion.p variants={fadeIn} className="text-foreground/70 text-lg leading-relaxed mb-8">
                Our Graniteside factory operates with modern rolling equipment capable of producing IBR, corrugated, and Q-tile profiles to any length. We control every stage — from the galvanised steel coil to the finished painted sheet on your truck.
              </motion.p>
              <motion.div variants={fadeIn}>
                <QuoteDialog buttonText="Get a Free Quote" buttonSize="lg" />
              </motion.div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              {[
                { number: "10+", label: "Years in Operation" },
                { number: "5,000+", label: "Projects Roofed" },
                { number: "4", label: "Product Categories" },
                { number: "20yr", label: "Paint Warranty" }
              ].map((stat, i) => (
                <motion.div key={i} variants={fadeIn} className="bg-card border border-border p-8 rounded-lg text-center">
                  <p className="font-heading text-4xl font-bold text-primary mb-2">{stat.number}</p>
                  <p className="text-foreground/70 font-medium text-sm">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-secondary uppercase tracking-tight mb-4">What We Stand For</h2>
            <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
          </div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            {values.map((val, i) => (
              <motion.div key={i} variants={fadeIn} className="bg-card border border-border p-8 rounded-lg flex gap-6">
                <div className="bg-primary/10 text-primary p-4 rounded-full h-fit shrink-0">
                  <val.icon className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-bold uppercase tracking-tight mb-3">{val.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{val.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-secondary uppercase tracking-tight mb-8">
                Why Builders Choose<br /><span className="text-primary">Roofing Hub</span>
              </h2>
              <motion.ul
                className="space-y-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={stagger}
              >
                {reasons.map((reason, i) => (
                  <motion.li key={i} variants={fadeIn} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground/80 leading-relaxed">{reason}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
            <div className="bg-secondary text-secondary-foreground p-10 rounded-2xl shadow-xl">
              <h3 className="font-heading text-2xl font-bold uppercase tracking-tight mb-4 text-white">Visit Our Factory</h3>
              <p className="text-secondary-foreground/70 leading-relaxed mb-8">
                We welcome contractors, developers, and homeowners to visit our Graniteside facility. See the materials first-hand, get accurate measurements, and talk to our sales team about bulk pricing.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <span className="text-primary font-bold text-sm uppercase tracking-wide w-20 shrink-0">Location</span>
                  <span className="text-secondary-foreground/80">Graniteside, Harare, Zimbabwe</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-primary font-bold text-sm uppercase tracking-wide w-20 shrink-0">Call</span>
                  <div>
                    <a href="tel:+263717171044" className="text-secondary-foreground/80 hover:text-primary block transition-colors">+263 717 171 044</a>
                    <a href="tel:+263788905660" className="text-secondary-foreground/80 hover:text-primary block transition-colors">+263 788 905 660</a>
                  </div>
                </div>
              </div>
              <Button asChild size="lg" className="w-full font-bold uppercase tracking-wide">
                <a href="tel:+263717171044" data-testid="button-about-call">Call Us Now</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
