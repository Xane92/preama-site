"use client";

import Image from "next/image";
import Link from "next/link";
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
  visible: { transition: { staggerChildren: 0.14 } },
};

const vp = { once: true, amount: 0.2 };

// ── page ──────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      {/* ──────────────────── HERO ──────────────────── */}
      <section className="py-20 md:py-36 px-4 bg-warm-cream text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-2xl mx-auto flex flex-col items-center"
        >
          {/* Portrait image */}
          <motion.div variants={fadeUp} className="mb-10 relative">
            <div className="w-44 h-44 md:w-56 md:h-56 rounded-full relative overflow-hidden shadow-xl shadow-warm-brown/20">
              <Image
                src="/images/amara-portrait.jpg"
                alt="Amara — founder of Preama"
                fill
                sizes="(max-width: 768px) 176px, 224px"
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute -inset-2 rounded-full border border-warm-brown/15 pointer-events-none" />
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-xs font-semibold tracking-[0.25em] uppercase text-terracotta mb-4"
          >
            About
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal leading-tight"
          >
            Meet Amara,{" "}
            <span className="whitespace-nowrap">founder of Preama</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-base md:text-lg text-warm-brown/70 mt-4 tracking-wide"
          >
            Chef.&nbsp; Editor.&nbsp; Creator.&nbsp; Builder.
          </motion.p>
        </motion.div>
      </section>

      {/* ─────────────────── MY STORY ───────────────────── */}
      <section className="py-16 md:py-24 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-start">

            {/* Text column */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={vp}
              variants={stagger}
              className="flex-1 w-full"
            >
              <motion.h2
                variants={fadeUp}
                className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mb-8 leading-snug"
              >
                The Story Behind the Craft
              </motion.h2>

              <motion.p
                variants={fadeUp}
                className="font-dm-sans text-base text-warm-brown/75 leading-relaxed mb-6"
              >
                I&apos;m a multi-disciplinary creative working across culinary
                arts, food business, video editing, and mobile content creation.
                I operate as both a creator and a builder — developing
                experiences through food and visuals while supporting others in
                their creative processes.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="font-dm-sans text-base text-warm-brown/75 leading-relaxed mb-6"
              >
                For me, cooking is not just a skill — it is a language of
                expression and experience. And video is not just editing — it is
                giving raw moments the structure they deserve.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="font-dm-sans text-base text-warm-brown/75 leading-relaxed"
              >
                Everything I do is rooted in one belief: creativity must be
                structured to be sustainable. Whether through a plated dish or a
                polished video, my goal is the same — to transform raw material
                into something meaningful and refined.
              </motion.p>
            </motion.div>

            {/* Image column — two real stacked images */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={vp}
              variants={stagger}
              className="flex-1 w-full flex flex-col gap-6"
            >
              <motion.div
                variants={fadeUp}
                className="relative aspect-video rounded-2xl overflow-hidden"
              >
                <Image
                  src="/images/amara-editing.jpg"
                  alt="Amara editing video"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="relative aspect-video rounded-2xl overflow-hidden"
              >
                <Image
                  src="/images/amara-camera.jpg"
                  alt="Amara shooting with camera"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ──────────────── MISSION & VISION ──────────────── */}
      <section className="py-16 md:py-24 px-4 bg-warm-cream">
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
              What Drives the Work
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-dm-sans text-warm-brown/65 text-sm md:text-base"
            >
              Purpose before process. Intention before output.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Mission */}
            <motion.div variants={fadeUp}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="h-full p-8 md:p-10 rounded-2xl bg-white border border-warm-brown/10 border-l-4 border-l-terracotta shadow-sm hover:shadow-lg hover:shadow-terracotta/10 transition-shadow duration-300"
              >
                <p className="font-dm-sans text-xs font-semibold tracking-[0.25em] uppercase text-terracotta mb-4">
                  Mission
                </p>
                <h3 className="font-playfair text-2xl font-bold text-charcoal mb-4 leading-snug">
                  Building meaningful experiences.
                </h3>
                <p className="font-dm-sans text-base text-warm-brown/75 leading-relaxed">
                  To build meaningful experiences through food and visual
                  storytelling — while helping others simplify and elevate their
                  creative process.
                </p>
              </motion.div>
            </motion.div>

            {/* Vision */}
            <motion.div variants={fadeUp}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
                className="h-full p-8 md:p-10 rounded-2xl bg-white border border-warm-brown/10 border-l-4 border-l-soft-gold shadow-sm hover:shadow-lg hover:shadow-soft-gold/10 transition-shadow duration-300"
              >
                <p className="font-dm-sans text-xs font-semibold tracking-[0.25em] uppercase text-soft-gold mb-4">
                  Vision
                </p>
                <h3 className="font-playfair text-2xl font-bold text-charcoal mb-4 leading-snug">
                  A multi-branch creative brand.
                </h3>
                <p className="font-dm-sans text-base text-warm-brown/75 leading-relaxed">
                  To grow a multi-branch creative brand that integrates culinary
                  artistry, food business, and digital storytelling.
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────── CTA BANNER ─────────────────── */}
      <section className="bg-charcoal py-16 md:py-24 px-4 text-center text-warm-cream">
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
            Let&apos;s create together.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-warm-cream/65 mt-4 text-base md:text-lg"
          >
            The best work starts with an honest conversation.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          >
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-terracotta text-white font-dm-sans font-semibold px-8 py-4 rounded-full hover:bg-warm-brown transition-colors duration-300 w-full sm:w-auto"
            >
              Chat on WhatsApp
            </a>
            <Link
              href="/contact"
              className="border-2 border-warm-cream/40 text-warm-cream font-dm-sans font-semibold px-8 py-4 rounded-full hover:bg-warm-cream hover:text-charcoal transition-colors duration-300 w-full sm:w-auto"
            >
              Get in Touch
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
