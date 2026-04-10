import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import ConsultModal from "@/components/layout/ConsultModal";

export default function CTA() {
  return (
    <section className="py-24 px-6 bg-card">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-heading font-semibold text-sm tracking-widest uppercase mb-4">
            Ready to Begin?
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-800 text-foreground mb-6 leading-tight">
            Your dream home is
            <br />
            <span className="text-primary">one conversation away.</span>
          </h2>
          <p className="text-muted-foreground font-body text-lg mb-8 max-w-xl mx-auto leading-relaxed">
            Book a free 30-minute design consultation. No commitments, no
            pressure just a chance to explore what's possible.
          </p>

          {/* Trust signals */}
          <div className="flex justify-center gap-6 flex-wrap mb-10">
            {[
              "Free consultation",
              "No commitment required",
              "Response within 24h",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-muted-foreground font-body"
              >
                <CheckCircle2 className="w-4 h-4 text-primary" />
                {item}
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-4 flex-wrap">
            <ConsultModal>
              <Button
                size="lg"
                className="rounded-full px-10 py-6 text-base font-heading font-semibold"
              >
                Book My Free Consult
              </Button>
            </ConsultModal>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-10 py-6 text-base font-heading font-semibold"
            >
              hello@moonspace.co
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
