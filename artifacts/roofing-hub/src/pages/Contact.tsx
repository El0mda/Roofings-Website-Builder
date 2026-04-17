import { useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, MapPin, Mail, Clock } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
};

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email").optional().or(z.literal("")),
  product: z.string().min(1, "Please select a product"),
  message: z.string().min(10, "Please provide some details about your project")
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function Contact() {
  useEffect(() => {
    document.title = "Contact Us | Roofing Hub Zimbabwe - Harare Roofing Supplier";
  }, []);

  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      product: "",
      message: ""
    }
  });

  const onSubmit = (data: ContactFormValues) => {
    console.log("Contact form submitted:", data);
    toast({
      title: "Inquiry Received!",
      description: "Our sales team will contact you shortly. Thank you!",
      duration: 5000,
    });
    form.reset();
  };

  return (
    <div className="w-full">
      {/* PAGE HEADER */}
      <section className="bg-secondary py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)", backgroundSize: "12px 12px" }}></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeIn} className="text-primary font-bold tracking-widest uppercase text-sm mb-3">Contact Us</motion.p>
            <motion.h1 variants={fadeIn} className="font-heading text-4xl md:text-6xl font-bold text-white uppercase tracking-tight mb-6">
              Get in Touch.<br />Get a Quote.
            </motion.h1>
            <motion.p variants={fadeIn} className="text-white/70 text-lg max-w-2xl leading-relaxed">
              Call, WhatsApp, or fill in the form. Our sales team is ready to help you order the right roofing materials for your project.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT DETAILS + FORM */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Details */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.h2 variants={fadeIn} className="font-heading text-3xl md:text-4xl font-bold text-secondary uppercase tracking-tight mb-10">
                Contact Details
              </motion.h2>

              <div className="space-y-8">
                {/* Phone */}
                <motion.div variants={fadeIn} className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-full shrink-0">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg uppercase tracking-tight mb-3">Call Us</h3>
                      <a
                        href="tel:+263717171044"
                        className="text-xl font-bold text-foreground hover:text-primary transition-colors block mb-1"
                        data-testid="link-contact-phone1"
                      >
                        +263 717 171 044
                      </a>
                      <a
                        href="tel:+263788905660"
                        className="text-xl font-bold text-foreground hover:text-primary transition-colors block"
                        data-testid="link-contact-phone2"
                      >
                        +263 788 905 660
                      </a>
                      <div className="mt-4 flex gap-3">
                        <Button asChild size="sm" className="font-bold uppercase tracking-wide text-xs">
                          <a href="tel:+263717171044">Call Now</a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* WhatsApp */}
                <motion.div variants={fadeIn} className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-[#25D366]/10 text-[#25D366] p-3 rounded-full shrink-0">
                      <MessageCircle className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg uppercase tracking-tight mb-2">WhatsApp</h3>
                      <p className="text-foreground/70 mb-4 text-sm">Send us your roof plan or measurements directly on WhatsApp for a quick quote.</p>
                      <Button asChild className="bg-[#25D366] hover:bg-[#1ebe5d] text-white font-bold uppercase tracking-wide" data-testid="button-contact-whatsapp">
                        <a href="https://wa.me/263717171044" target="_blank" rel="noopener noreferrer">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Chat on WhatsApp
                        </a>
                      </Button>
                    </div>
                  </div>
                </motion.div>

                {/* Location */}
                <motion.div variants={fadeIn} className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-full shrink-0">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg uppercase tracking-tight mb-2">Our Factory</h3>
                      <p className="text-foreground/80 font-medium">Graniteside, Harare, Zimbabwe</p>
                      <p className="text-foreground/60 text-sm mt-1">Walk-in customers welcome</p>
                    </div>
                  </div>
                </motion.div>

                {/* Hours */}
                <motion.div variants={fadeIn} className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-full shrink-0">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg uppercase tracking-tight mb-3">Business Hours</h3>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between gap-8">
                          <span className="text-foreground/70">Mon – Fri</span>
                          <span className="font-bold">7:30am – 5:00pm</span>
                        </div>
                        <div className="flex justify-between gap-8">
                          <span className="text-foreground/70">Saturday</span>
                          <span className="font-bold">8:00am – 1:00pm</span>
                        </div>
                        <div className="flex justify-between gap-8">
                          <span className="text-foreground/70">Sunday</span>
                          <span className="font-bold text-foreground/50">Closed</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div variants={fadeIn} className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-full shrink-0">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg uppercase tracking-tight mb-2">Email</h3>
                      <a href="mailto:sales@roofinghub.co.zw" className="text-foreground/80 hover:text-primary transition-colors" data-testid="link-contact-email">
                        sales@roofinghub.co.zw
                      </a>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Inquiry Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-secondary uppercase tracking-tight mb-10">
                Send Us a Message
              </h2>

              <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-bold text-foreground/90">Full Name *</FormLabel>
                            <FormControl>
                              <Input placeholder="John Moyo" {...field} className="bg-muted/50" data-testid="input-contact-name" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-bold text-foreground/90">Phone Number *</FormLabel>
                            <FormControl>
                              <Input placeholder="+263 7XX XXX XXX" {...field} className="bg-muted/50" data-testid="input-contact-phone" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-bold text-foreground/90">Email Address (optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="john@example.com" {...field} className="bg-muted/50" data-testid="input-contact-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="product"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-bold text-foreground/90">Product Interest *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="bg-muted/50" data-testid="select-contact-product">
                                <SelectValue placeholder="Select a product" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="ibr">IBR Roofing Sheets</SelectItem>
                              <SelectItem value="corrugated">Corrugated Sheets</SelectItem>
                              <SelectItem value="qtiles">Q-Tiles</SelectItem>
                              <SelectItem value="chromadeck">Chromadeck</SelectItem>
                              <SelectItem value="multiple">Multiple / Unsure</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="font-bold text-foreground/90">Project Details *</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell us about your project — roof size (m²), number of sheets, specific lengths, colors, etc."
                              className="min-h-[140px] resize-none bg-muted/50"
                              {...field}
                              data-testid="textarea-contact-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button type="submit" size="lg" className="w-full font-bold uppercase tracking-wide" data-testid="button-contact-submit">
                      Send Inquiry
                    </Button>
                  </form>
                </Form>
              </div>

              {/* Map */}
              <div className="mt-8 rounded-xl overflow-hidden border border-border shadow-sm h-72">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.123456789!2d31.0472!3d-17.8380!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931a4e70b7ab249%3A0xef2f2c89e40e0bec!2sGraniteside%2C%20Harare%2C%20Zimbabwe!5e0!3m2!1sen!2szw!4v1690000000000!5m2!1sen!2szw"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Roofing Hub Zimbabwe - Graniteside, Harare"
                  data-testid="iframe-map"
                ></iframe>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
