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

const serviceBlocks = [
  {
    icon: <UtensilsIcon />,
    title: "Culinary Arts",
    description:
      "Food is my first language. I create through flavor, texture, and presentation — rooted in Nigerian cuisine and expanded through fusion.",
    offerings: [
      "Nigerian & Fusion Cuisine",
      "Food Presentation & Plating",
      "Recipe Development",
      "Culinary Storytelling",
    ],
    cta: "Book a Culinary Session",
    reversed: false,
    image: "/images/preama-box.jpg",
    imageAlt: "Preama Bites curated meal box",
  },
  {
    icon: <VideoIcon />,
    title: "Video Editing & Videography",
    description:
      "I turn raw footage into structured, engaging visual stories — helping creators and brands show up with clarity and consistency.",
    offerings: [
      "Short-Form & Long-Form Editing",
      "Mobile Videography",
      "Social Media Optimization",
      "Story-Driven Visual Sequencing",
    ],
    cta: "Discuss Your Project",
    reversed: true,
    image: "/images/amara-editing.jpg",
    imageAlt: "Amara at her editing desk",
  },
  {
    icon: <SupportIcon />,
    title: "Creator & Brand Support",
    description:
      "Behind every great creator is a system that works. I help reduce editing pressure and bring structure to your creative workflow.",
    offerings: [
      "Editing Workflow Relief",
      "Post-Production for Videographers",
      "Visual Storytelling for Small Brands",
    ],
    cta: "Let's Simplify Your Workflow",
    reversed: false,
    image: "/images/amara-camera.jpg",
    imageAlt: "Amara shooting content",
  },
];

const personas = [
  {
    title: "Content Creators",
    description:
      "Overwhelmed by editing? I take that weight off so you can focus on creating.",
  },
  {
    title: "Mobile Videographers",
    description:
      "Need reliable post-production? I bring structure and polish to your raw footage.",
  },
  {
    title: "Small Brands",
    description:
      "Want consistent visual storytelling? I help you look as good as your work deserves.",
  },
];

// ── page ──────────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  return (
    <>
      {/* ──────────────────── HERO ──────────────────── */}
      <section className="py-20 md:py-36 px-4 bg-warm-cream text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-3xl mx-auto"
        >
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-xs font-semibold tracking-[0.25em] uppercase text-terracotta mb-6"
          >
            Services
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal leading-tight"
          >
            What I Bring to the Table
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-base md:text-lg text-warm-brown/75 mt-6 leading-relaxed max-w-2xl mx-auto"
          >
            Culinary artistry, visual storytelling, and creative support — all
            built on one principle: excellence through intention.
          </motion.p>
        </motion.div>
      </section>

      {/* ───────────────── SERVICE BLOCKS ───────────────── */}
      {serviceBlocks.map((service, index) => (
        <section
          key={service.title}
          className={`py-16 md:py-24 px-4 ${index % 2 === 0 ? "bg-warm-cream" : "bg-white"}`}
        >
          <div className="max-w-7xl mx-auto">
            <div
              className={`flex flex-col ${
                service.reversed ? "md:flex-row-reverse" : "md:flex-row"
              } gap-12 md:gap-20 items-center`}
            >
              {/* ── text side ── */}
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={vp}
                variants={stagger}
                className="flex-1 w-full"
              >
                <motion.div
                  variants={fadeUp}
                  className="w-14 h-14 rounded-xl bg-warm-cream flex items-center justify-center text-warm-brown mb-6 border border-warm-brown/10"
                >
                  {service.icon}
                </motion.div>

                <motion.h2
                  variants={fadeUp}
                  className="font-playfair text-3xl md:text-4xl font-bold text-charcoal mb-4 leading-snug"
                >
                  {service.title}
                </motion.h2>

                <motion.p
                  variants={fadeUp}
                  className="font-dm-sans text-base text-warm-brown/75 leading-relaxed mb-8"
                >
                  {service.description}
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  className="flex flex-wrap gap-2 mb-10"
                >
                  {service.offerings.map((offering) => (
                    <span
                      key={offering}
                      className="font-dm-sans text-xs font-medium px-4 py-2 rounded-full border border-warm-brown/20 text-warm-brown bg-warm-cream hover:border-soft-gold hover:text-soft-gold transition-colors duration-200 cursor-default"
                    >
                      {offering}
                    </span>
                  ))}
                </motion.div>

                <motion.div variants={fadeUp}>
                  <a
                    href={siteConfig.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-terracotta text-white font-dm-sans font-semibold px-8 py-4 rounded-full hover:bg-warm-brown transition-colors duration-300"
                  >
                    {service.cta}
                  </a>
                </motion.div>
              </motion.div>

              {/* ── real image ── */}
              <motion.div
                initial={{ opacity: 0, x: service.reversed ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={vp}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                className="flex-1 w-full"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* ─────────────── WHO I WORK WITH ────────────────── */}
      <section className="py-16 md:py-24 px-4 bg-[#FFF3E8]">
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
              Who I Work With
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-dm-sans text-warm-brown/65 text-sm md:text-base"
            >
              If any of these sound like you — we should talk.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {personas.map((persona) => (
              <motion.div key={persona.title} variants={fadeUp}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18 }}
                  className="h-full p-8 rounded-2xl border border-warm-brown/15 bg-white hover:border-soft-gold hover:shadow-2xl hover:shadow-warm-brown/10 transition-colors duration-300 group"
                >
                  <h3 className="font-playfair text-xl text-charcoal mb-3 group-hover:text-warm-brown transition-colors duration-300">
                    {persona.title}
                  </h3>
                  <p className="font-dm-sans text-sm text-warm-brown/65 leading-relaxed">
                    {persona.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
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
            Let&apos;s build something worth watching.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-white/80 mt-4 text-base md:text-lg"
          >
            Every great project starts with a conversation.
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
              Chat on WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="border-2 border-white text-white font-dm-sans font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-terracotta transition-colors duration-300 w-full sm:w-auto"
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

function SupportIcon() {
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
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87" />
      <path d="M16 3.13a4 4 0 010 7.75" />
    </svg>
  );
}
