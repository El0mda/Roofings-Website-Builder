import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const quoteSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address").optional().or(z.literal("")),
  product: z.string().min(1, "Please select a product"),
  message: z.string().min(10, "Please provide some details about your project")
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

interface QuoteDialogProps {
  buttonText?: string;
  buttonVariant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  buttonSize?: "default" | "sm" | "lg" | "icon";
  className?: string;
}

export default function QuoteDialog({ 
  buttonText = "Get a Free Quote", 
  buttonVariant = "primary", 
  buttonSize = "default",
  className = ""
}: QuoteDialogProps) {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      product: "",
      message: ""
    }
  });

  const onSubmit = (data: QuoteFormValues) => {
    // In a real app, this would be an API call
    console.log("Quote requested:", data);
    
    toast({
      title: "Quote Request Received!",
      description: "Our team will contact you shortly with pricing details.",
      duration: 5000,
    });
    
    setOpen(false);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          variant={buttonVariant as any} 
          size={buttonSize} 
          className={`font-bold uppercase tracking-wide ${className}`}
          data-testid="button-open-quote"
        >
          {buttonText}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] border-border">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl uppercase tracking-tight text-primary">Get a Free Quote</DialogTitle>
          <DialogDescription className="text-base text-foreground/80">
            Fill out the form below and our sales team will get back to you with pricing.
          </DialogDescription>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="font-bold text-foreground/90">Full Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="John Doe" {...field} className="bg-muted/50 border-border" data-testid="input-quote-name" />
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
                      <Input placeholder="+263..." {...field} className="bg-muted/50 border-border" data-testid="input-quote-phone" />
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
                  <FormLabel className="font-bold text-foreground/90">Email Address</FormLabel>
                  <FormControl>
                    <Input placeholder="john@example.com" {...field} className="bg-muted/50 border-border" data-testid="input-quote-email" />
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
                      <SelectTrigger className="bg-muted/50 border-border" data-testid="select-quote-product">
                        <SelectValue placeholder="Select a roofing material" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="ibr">IBR Roofing Sheets</SelectItem>
                      <SelectItem value="corrugated">Corrugated Sheets</SelectItem>
                      <SelectItem value="qtiles">Q-Tiles</SelectItem>
                      <SelectItem value="chromadeck">Chromadeck</SelectItem>
                      <SelectItem value="accessories">Roofing Accessories</SelectItem>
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
                  <FormLabel className="font-bold text-foreground/90">Project Details (Meters/Sheets needed) *</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Tell us roughly how many sheets or square meters you need..." 
                      className="min-h-[100px] resize-none bg-muted/50 border-border" 
                      {...field} 
                      data-testid="textarea-quote-message"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="pt-4 flex justify-end">
              <Button type="submit" size="lg" className="w-full md:w-auto font-bold tracking-wide" data-testid="button-submit-quote">
                REQUEST QUOTE
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}