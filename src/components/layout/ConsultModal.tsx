import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function ConsultModal({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: Connect real API backend to send the form data here.
    console.log("Form submitted");

    setIsSubmitting(false);
    setOpen(false); // Close Modal
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-4xl p-0 overflow-hidden bg-background border-none shadow-2xl">
        <div className="grid md:grid-cols-2">
          {/* Left Column: Image/Visual */}
          <div className="hidden md:block relative h-full bg-muted">
            <img 
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80" 
              alt="Beautiful Japandi Interior" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <h3 className="font-heading text-2xl font-bold mb-2">Let's create your perfect space</h3>
              <p className="font-body text-white/90">A home that truly understands the way you live.</p>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="p-8 md:p-10">
            <DialogHeader className="mb-6">
              <DialogTitle className="font-heading text-3xl font-bold">Book a Free Consult</DialogTitle>
              <DialogDescription className="font-body text-base mt-2">
                Leave your details below and our design team will reach out within 24 hours.
              </DialogDescription>
            </DialogHeader>

            <form className="grid gap-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-foreground">Name</label>
                  <input 
                    id="name" 
                    required
                    className="flex h-11 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" 
                    placeholder="John Doe" 
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-bold text-foreground">Phone</label>
                  <input 
                    id="phone" 
                    type="tel" 
                    required
                    className="flex h-11 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" 
                    placeholder="081-234-5678" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-foreground">Email</label>
                  <input 
                    id="email" 
                    type="email" 
                    required
                    className="flex h-11 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" 
                    placeholder="john@example.com" 
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="type" className="text-sm font-bold text-foreground">Project Type</label>
                  <div className="relative">
                    <select 
                      id="type" 
                      required
                      defaultValue=""
                      className="flex h-11 w-full appearance-none rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <option value="" disabled>Select an option...</option>
                      <option value="living-room">Living Room Refresh</option>
                      <option value="bedroom">Bedroom Makeover</option>
                      <option value="full-condo">Full Condo/House</option>
                      <option value="commercial">Commercial/Office</option>
                    </select>
                    {/* Select arrow icon */}
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="details" className="text-sm font-bold text-foreground">Project Details</label>
                <textarea 
                  id="details" 
                  className="flex min-h-[100px] w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary resize-none" 
                  placeholder="Tell us about your space and what you're looking to achieve... (e.g. A 35 sqm condo in Sukhumvit)" 
                />
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full mt-4 font-heading font-semibold text-lg h-14 rounded-xl disabled:opacity-70">
                {isSubmitting ? "Submitting..." : "Request Consultation"}
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}