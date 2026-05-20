"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import siteConfig from "@/data/siteConfig";
import { useSiteImages, img } from "@/hooks/useSiteImages";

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

// ── service card data ────────────────────────────────────────────────────────

const cards = [
  {
    icon: <UtensilsIcon />,
    title: "Preama Foods",
    description:
      "Nigerian and fusion cuisine, food presentation, recipe development, and culinary storytelling through culture and taste.",
    href: "/services",
  },
  {
    icon: <VideoIcon />,
    title: "Video Editor & Videographer",
    description:
      "Short-form and long-form video editing, mobile videography, social media optimization, and story-driven visual sequencing.",
    href: "/services",
  },
  {
    icon: <SparkleIcon />,
    title: "Preama Bites",
    description:
      "A food bistro brand centered on thoughtfully prepared meals, where comfort meets craft.",
    href: "/preama-bites",
  },
];

// ── page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const images = useSiteImages();
  return (
    <>
      {/* ────────────────────── HERO ────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 bg-gradient-to-b from-cream via-[#EDE7D6] to-[#E5DDCA] overflow-hidden">
        {/* subtle background texture rings */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-[600px] h-[600px] rounded-full border border-forest-green/5" />
          <div className="absolute w-[900px] h-[900px] rounded-full border border-forest-green/5" />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="relative max-w-4xl mx-auto"
        >
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-xs font-semibold tracking-[0.25em] uppercase text-gold mb-6"
          >
            {siteConfig.siteName}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-dark-green leading-tight tracking-tight"
          >
            {siteConfig.tagline}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-base md:text-xl text-forest-green/75 max-w-xl mx-auto mt-6 leading-relaxed"
          >
            Transforming raw material into meaningful, refined experiences.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          >
            <Link
              href="/services"
              className="bg-gold text-dark-green font-dm-sans font-semibold px-8 py-4 rounded-full hover:bg-light-gold transition-colors duration-300 w-full sm:w-auto"
            >
              Explore Services
            </Link>
            <Link
              href="/contact"
              className="border-2 border-forest-green text-forest-green font-dm-sans font-semibold px-8 py-4 rounded-full hover:bg-forest-green hover:text-cream transition-colors duration-300 w-full sm:w-auto"
            >
              Get in Touch
            </Link>
          </motion.div>
        </motion.div>

        {/* scroll nudge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        >
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="text-forest-green/40"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </motion.span>
        </motion.div>
      </section>

      {/* ────────────────── WHAT WE DO ────────────────────── */}
      <section className="py-16 md:py-24 px-4 bg-cream">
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
              className="font-playfair text-3xl md:text-4xl text-dark-green mb-4"
            >
              What We Do
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-dm-sans text-forest-green/65 text-sm md:text-base"
            >
              Three disciplines. One creative vision.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {cards.map((card) => (
              <motion.div key={card.title} variants={fadeUp} className="h-full">
                <Link href={card.href} className="group block h-full">
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ type: "spring", stiffness: 280, damping: 18 }}
                    className="h-full p-8 rounded-2xl border border-forest-green/15 bg-white hover:border-light-gold hover:shadow-2xl hover:shadow-forest-green/10 transition-colors duration-300"
                  >
                    <div className="w-14 h-14 rounded-xl bg-cream flex items-center justify-center text-forest-green group-hover:text-light-gold transition-colors duration-300 mb-6">
                      {card.icon}
                    </div>
                    <h3 className="font-playfair text-xl text-dark-green mb-3 group-hover:text-forest-green transition-colors duration-300">
                      {card.title}
                    </h3>
                    <p className="font-dm-sans text-sm text-forest-green/65 leading-relaxed">
                      {card.description}
                    </p>
                    <p className="font-dm-sans text-xs text-light-gold font-semibold mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 tracking-wide">
                      Learn more →
                    </p>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ────────────────── PHILOSOPHY ───────────────────── */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={vp}
        variants={fadeUp}
        className="bg-dark-green text-cream py-16 md:py-24 px-4"
      >
        <div className="max-w-4xl mx-auto text-center">
          <span
            aria-hidden
            className="font-playfair text-7xl text-light-gold/30 leading-none block mb-2 select-none"
          >
            &ldquo;
          </span>
          <p className="font-playfair text-2xl md:text-3xl lg:text-4xl italic leading-relaxed tracking-wide">
            Excellence is not accidental. It is built through order, discipline,
            and intentional creation.
          </p>
          <span
            aria-hidden
            className="font-playfair text-7xl text-light-gold/30 leading-none block mt-2 select-none"
          >
            &rdquo;
          </span>
        </div>
      </motion.section>

      {/* ────────────────── FEATURED WORK ────────────────── */}
      <section className="py-16 md:py-24 px-4 bg-cream">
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
              className="font-playfair text-3xl md:text-4xl text-dark-green mb-4"
            >
              Selected Work
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-dm-sans text-forest-green/65 text-sm md:text-base"
            >
              Portfolio coming soon. Great things take time.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <motion.div
              variants={fadeUp}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden"
            >
              <Image
                src={img(images, "preama-box.jpg")}
                alt="Preama Bites meal box"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden"
            >
              <Image
                src={img(images, "amara-camera.jpg")}
                alt="Amara filming with camera"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
                unoptimized
              />
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[#1B3A1E] to-[#142B16] flex items-center justify-center group cursor-default"
            >
              <div className="absolute inset-0 bg-dark-green/25 group-hover:bg-dark-green/15 transition-colors duration-500" />
              <div className="relative text-center px-6">
                <p className="font-dm-sans text-cream/90 text-xs font-semibold tracking-[0.22em] uppercase">
                  Coming Soon
                </p>
                <div className="w-8 h-px bg-cream/40 mx-auto mt-3" />
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[#C9A84C] to-[#1B3A1E] flex items-center justify-center group cursor-default"
            >
              <div className="absolute inset-0 bg-dark-green/25 group-hover:bg-dark-green/15 transition-colors duration-500" />
              <div className="relative text-center px-6">
                <p className="font-dm-sans text-cream/90 text-xs font-semibold tracking-[0.22em] uppercase">
                  Coming Soon
                </p>
                <div className="w-8 h-px bg-cream/40 mx-auto mt-3" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─────────────────── CTA BANNER ──────────────────── */}
      <section className="bg-forest-green py-16 md:py-24 px-4 text-center text-cream">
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
            Ready to create something meaningful?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-cream/80 mt-4 text-base md:text-lg"
          >
            Let&apos;s talk. Every great project starts with a conversation.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          >
            <a
              href={siteConfig.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gold text-dark-green font-dm-sans font-semibold px-8 py-4 rounded-full hover:bg-light-gold transition-colors duration-300 w-full sm:w-auto"
            >
              Chat on WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="border-2 border-cream text-cream font-dm-sans font-semibold px-8 py-4 rounded-full hover:bg-cream hover:text-forest-green transition-colors duration-300 w-full sm:w-auto"
            >
              Call Now
            </a>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}

// ── icons ─────────────────────────────────────────────────────────────────────

function UtensilsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
    >
      <path d="M3 2v7c0 1.1.9 2 2 2h1v11a1 1 0 002 0V11h1a2 2 0 002-2V2" />
      <path d="M16 2v9" />
      <path d="M14 2v4a2 2 0 002 2h4V2" />
      <path d="M18 13v9" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
    >
      <rect x="2" y="5" width="14" height="14" rx="2" />
      <path d="M16 9l5-3v12l-5-3V9z" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-7 h-7"
    >
      <path d="M12 3l1.912 5.813L19 9.75l-5.088 1.937L12 17.5l-1.912-5.813L5 9.75l5.088-1.937L12 3z" />
      <path d="M5 17l.824 2.507L8 20.5l-2.176.993L5 24l-.824-2.507L2 20.5l2.176-.993L5 17z" />
      <path d="M19 2l.824 2.507L22 5.5l-2.176.993L19 9l-.824-2.507L16 5.5l2.176-.993L19 2z" />
    </svg>
  );
}
