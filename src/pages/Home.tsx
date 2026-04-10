import React, { useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import Collections from "@/components/home/Collections";
import Footer from "@/components/layout/Footer";
import { Logo } from "@/components/ui/logo";

// Lazy Loaded Components
const Process = React.lazy(() => import("@/components/home/Process"));
const Transformations = React.lazy(() => import("@/components/home/Transformations"));
const ClientStories = React.lazy(() => import("@/components/home/ClientStories"));
const AboutUs = React.lazy(() => import("@/components/home/AboutUs"));
const Philosophy = React.lazy(() => import("@/components/home/Philosophy"));
const FAQ = React.lazy(() => import("@/components/home/FAQ"));
const CTA = React.lazy(() => import("@/components/home/CTA"));
const SocialFeed = React.lazy(() => import("@/components/home/SocialFeed"));

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate asset loading time for the preloader
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center justify-center gap-4"
            >
              <Logo className="h-20 w-20 drop-shadow-md" />
              <div className="text-4xl font-heading font-semibold text-primary">
                moonspace
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-background relative">
        <Navbar />
        <Hero />
        <Collections />
        <Suspense fallback={<div className="h-96 flex items-center justify-center text-primary/50">Loading section...</div>}>
          <Process />
          <Transformations />
          <ClientStories />
          <AboutUs />
          <Philosophy />
          <FAQ />
          <CTA />
          <SocialFeed />
        </Suspense>
        <Footer />
      </div>
    </>
  );
}
