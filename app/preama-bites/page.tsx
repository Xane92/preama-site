"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import siteConfig from "@/data/siteConfig";

// ── animation primitives ─────────────────────────────────────────────────────

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

const vp = { once: true, amount: 0.2 };

// ── data ──────────────────────────────────────────────────────────────────────

const offerings = [
  {
    title: "Curated Meal Concepts",
    description:
      "Thoughtfully designed menus that balance flavor, nutrition, and presentation.",
  },
  {
    title: "Comfort Meets Creativity",
    description: "Familiar flavors reimagined with intention and craft.",
  },
  {
    title: "Event & Experience Catering",
    description: "Food experiences designed for moments that matter.",
  },
  {
    title: "Quality-First Preparation",
    description:
      "Every ingredient chosen with care. Every plate finished with pride.",
  },
];

// ── page ──────────────────────────────────────────────────────────────────────

export default function PreAmaBitesPage() {
  return (
    <>
      {/* ──────────────────── HERO ──────────────────── */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4 bg-charcoal overflow-hidden">
        {/* Warm glow — radial blob centered behind headline */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full blur-3xl opacity-25"
          style={{
            background:
              "radial-gradient(ellipse at center, #C96B4F 0%, #5C3D2E 50%, transparent 80%)",
          }}
        />

        {/* Decorative rings */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-[380px] h-[380px] rounded-full border border-warm-cream/[0.06]" />
          <div className="absolute w-[620px] h-[620px] rounded-full border border-warm-cream/[0.03]" />
          <div className="absolute w-[860px] h-[860px] rounded-full border border-warm-cream/[0.02]" />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative max-w-3xl mx-auto"
        >
          {/* Sub-brand eyebrow */}
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-xs font-semibold tracking-[0.3em] uppercase text-terracotta mb-8"
          >
            A Food Bistro Brand by {siteConfig.siteName}
          </motion.p>

          {/* Main headline */}
          <motion.h1
            variants={fadeUp}
            className="font-playfair text-5xl sm:text-7xl md:text-8xl font-bold text-warm-cream leading-none tracking-tight"
          >
            Preama Bites
          </motion.h1>

          {/* Decorative rule */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-3 justify-center my-8"
          >
            <div className="w-14 h-px bg-soft-gold/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-soft-gold/60" />
            <div className="w-14 h-px bg-soft-gold/40" />
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-lg md:text-xl text-warm-cream/70 italic tracking-wide"
          >
            Where comfort meets craft.
          </motion.p>
        </motion.div>
      </section>

      {/* ────────────────── THE STORY ───────────────────── */}
      <section className="py-16 md:py-24 px-4 bg-warm-cream">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-center">
            {/* Text */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={vp}
              variants={stagger}
              className="flex-1 w-full"
            >
              <motion.h2
                variants={fadeUp}
                className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mb-6 leading-snug"
              >
                More Than a Meal
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="font-dm-sans text-base text-warm-brown/75 leading-relaxed mb-6"
              >
                Preama Bites is a food bistro brand built on one belief — that
                every plate tells a story. We blend comfort food with creative
                cuisine, turning everyday meals into intentional experiences.
                Every dish is curated for quality, crafted for presentation, and
                rooted in the flavors of Nigerian cuisine with a creative twist.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="font-dm-sans text-base text-warm-brown/75 leading-relaxed"
              >
                Founded by Amara, Preama Bites is growing from a passion project
                into a recognizable food lifestyle experience — one plate at a
                time.
              </motion.p>
            </motion.div>

            {/* Real image */}
            <motion.div
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={vp}
              transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
              className="flex-1 w-full"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image
                  src="/images/preama-box.jpg"
                  alt="Preama Bites meal box"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ────────────── WHAT WE OFFER + MENU ──────────────── */}
      <section className="py-16 md:py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            variants={stagger}
            className="text-center mb-10 md:mb-16"
          >
            <motion.h2
              variants={fadeUp}
              className="font-playfair text-3xl md:text-4xl text-charcoal mb-4"
            >
              What We Bring to Your Table
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-dm-sans text-warm-brown/65 text-sm md:text-base"
            >
              Every element considered. Every detail deliberate.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 gap-8"
          >
            {offerings.map((item) => (
              <motion.div key={item.title} variants={fadeUp}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18 }}
                  className="h-full p-8 rounded-2xl border border-warm-brown/15 bg-warm-cream hover:border-terracotta hover:shadow-xl hover:shadow-terracotta/10 transition-colors duration-300 group"
                >
                  {/* Terracotta accent bar */}
                  <div className="w-8 h-0.5 bg-terracotta/30 group-hover:bg-terracotta group-hover:w-12 transition-all duration-300 mb-5 rounded-full" />
                  <h3 className="font-playfair text-xl text-charcoal mb-3 group-hover:text-terracotta transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="font-dm-sans text-sm text-warm-brown/65 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Menu & Price List images */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            variants={stagger}
            className="mt-16"
          >
            <motion.h3
              variants={fadeUp}
              className="font-playfair text-2xl md:text-3xl text-charcoal mb-3 text-center"
            >
              Our Menu &amp; Pricing
            </motion.h3>
            <motion.p
              variants={fadeUp}
              className="font-dm-sans text-warm-brown/65 text-sm text-center mb-10"
            >
              Take a look at what we have on offer.
            </motion.p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div
                variants={fadeUp}
                className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-warm-cream shadow-lg border border-warm-brown/10"
              >
                <Image
                  src="/images/preama-menu.jpg"
                  alt="Preama Foods menu"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  quality={85}
                  className="object-contain"
                />
              </motion.div>
              <motion.div
                variants={fadeUp}
                className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-warm-cream shadow-lg border border-warm-brown/10"
              >
                <Image
                  src="/images/preama-pricelist.jpg"
                  alt="Preama Foods price list"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  quality={85}
                  className="object-contain"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────── CTA BANNER ─────────────────── */}
      <section className="bg-terracotta py-16 md:py-24 px-4 text-center text-white">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={vp}
          variants={stagger}
          className="max-w-3xl mx-auto"
        >
          <motion.h2
            variants={fadeUp}
            className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
          >
            Hungry for something meaningful?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-white/80 mt-4 text-base md:text-lg"
          >
            Let&apos;s create a food experience you won&apos;t forget.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          >
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-terracotta font-dm-sans font-semibold px-8 py-4 rounded-full hover:bg-warm-cream transition-colors duration-300 w-full sm:w-auto"
            >
              Order via WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="border-2 border-white text-white font-dm-sans font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-terracotta transition-colors duration-300 w-full sm:w-auto"
            >
              Call to Order
            </a>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
