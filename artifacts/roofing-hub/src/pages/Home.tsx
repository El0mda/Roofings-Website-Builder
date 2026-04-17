import { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2, ShieldCheck, Truck, Banknote, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import QuoteDialog from "@/components/QuoteDialog";

export default function Home() {
  useEffect(() => {
    document.title = "Roofing Hub Zimbabwe | Quality Roofing Materials in Harare";
  }, []);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center bg-secondary overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&h=900&fit=crop&q=80" 
            alt="Roofing construction" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-secondary/80"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/60 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
          <div className="max-w-3xl">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 bg-primary/20 text-primary border border-primary/30 rounded-full text-sm font-bold tracking-wider uppercase mb-6">
                <CheckCircle2 className="h-4 w-4" />
                Trusted across Zimbabwe
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-heading font-bold text-white mb-6 leading-[1.1] uppercase">
                Strong Roofs <br/> <span className="text-primary">Start Here.</span>
              </motion.h1>
              
              <motion.p variants={fadeIn} className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl leading-relaxed">
                Industrial-grade IBR, Corrugated, Q-Tiles, and Chromadeck roofing materials manufactured right here in Harare. Built tough for the Zimbabwean climate without breaking the bank.
              </motion.p>
              
              <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
                <QuoteDialog buttonText="Get a Free Quote" buttonSize="lg" className="text-base" />
                <Button asChild variant="outline" size="lg" className="bg-white/5 border-white/20 text-white hover:bg-white/10 hover:text-white font-bold tracking-wide uppercase">
                  <a href="tel:+263717171044">Call Now: 0717 171 044</a>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US - KEY BENEFITS */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-tight text-secondary mb-4">
              Why Zimbabwe Builders Trust Us
            </h2>
            <p className="text-foreground/70 text-lg">
              We cut out the middlemen to bring you direct-from-factory prices on premium steel roofing materials.
            </p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {[
              {
                icon: Banknote,
                title: "Unbeatable Prices",
                desc: "We manufacture locally in Graniteside, meaning you get the best factory-direct prices per meter."
              },
              {
                icon: ShieldCheck,
                title: "Built to Last",
                desc: "Heavy-duty galvanised and chromadeck sheets with up to 20-year paint warranties."
              },
              {
                icon: Truck,
                title: "Fast Delivery",
                desc: "We supply and deliver bulk orders straight to your construction site anywhere in Harare and beyond."
              }
            ].map((feature, i) => (
              <motion.div key={i} variants={fadeIn} className="bg-card border border-border p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                <div className="absolute top-0 right-0 -mt-6 -mr-6 text-muted opacity-20 group-hover:text-primary group-hover:opacity-10 transition-colors duration-500">
                  <feature.icon className="h-32 w-32" />
                </div>
                <div className="bg-primary/10 p-4 rounded-full w-fit mb-6 text-primary">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-heading font-bold uppercase tracking-tight mb-3">{feature.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PRODUCTS HIGHLIGHT */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-tight text-secondary mb-4">
                Premium Roofing Products
              </h2>
              <p className="text-foreground/70 text-lg">
                Available in multiple profiles, thicknesses (0.25mm - 0.4mm+), and colours.
              </p>
            </div>
            <Button asChild variant="outline" className="font-bold border-secondary/20 hover:bg-secondary hover:text-white uppercase tracking-wide">
              <Link href="/products">View All Products <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "IBR Sheets", img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&h=400&fit=crop", desc: "Industrial strength profile for low pitch roofs." },
              { name: "Corrugated", img: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600&h=400&fit=crop", desc: "The classic, affordable S-rib profile." },
              { name: "Q-Tiles", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop", desc: "Tile aesthetic with the strength of steel." },
              { name: "Chromadeck", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop", desc: "Pre-painted, premium finish in varied colours." }
            ].map((prod, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative h-64 rounded-lg overflow-hidden mb-4">
                  <img src={prod.img} alt={prod.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-white font-heading font-bold text-2xl uppercase tracking-tight">{prod.name}</h3>
                </div>
                <p className="text-foreground/70 text-sm">{prod.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-secondary p-8 md:p-12 rounded-2xl shadow-2xl">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight text-white mb-4">
                Ready to order your materials?
              </h2>
              <p className="text-white/80 text-lg">
                Visit our Graniteside factory today or send us your roof plan for a comprehensive free quote.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
              <QuoteDialog buttonText="Get Free Quote" buttonVariant="default" buttonSize="lg" className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white border-0" />
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto bg-white text-secondary hover:bg-white/90 border-0 font-bold uppercase tracking-wide">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-tight text-secondary mb-4">
              What Builders Say
            </h2>
            <div className="w-20 h-1.5 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Tendai M.",
                role: "Homeowner, Borrowdale",
                text: "The Chromadeck sheets from Roofing Hub completely transformed my new build. The quality is exceptional and the team at Graniteside loaded my truck quickly."
              },
              {
                name: "Kuda C.",
                role: "Contractor",
                text: "As a builder, price and reliability are everything. I buy all my IBR sheets here because they never run out of stock and the thickness is always exactly as advertised."
              },
              {
                name: "Sarah Z.",
                role: "Property Developer",
                text: "We ordered Q-Tiles for a cluster home project. Not only were they the most affordable quote we got, but the delivery to the site was on time."
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-card border border-border p-8 rounded-lg shadow-sm">
                <div className="flex gap-1 text-primary mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="text-foreground/80 italic mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}