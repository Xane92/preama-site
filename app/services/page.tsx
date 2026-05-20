"use client";

import Image from "next/image";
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

// ── data ──────────────────────────────────────────────────────────────────────

const serviceBlocks = [
  {
    icon: <UtensilsIcon />,
    title: "Preama Foods",
    description:
      "Food is our first language. We create through flavor, texture, and presentation, rooted in Nigerian cuisine and expanded through fusion.",
    offerings: [
      "Nigerian & Fusion Cuisine",
      "Food Presentation & Plating",
      "Recipe Development",
      "Culinary Storytelling",
    ],
    cta: "Book a Session",
    reversed: false,
    imageFile: "amara-cooking.jpg",
    imageAlt: "Chef Amara cooking",
  },
  {
    icon: <VideoIcon />,
    title: "Video Editing & Videography",
    description:
      "We turn raw footage into structured, engaging visual stories, helping creators and brands show up with clarity and consistency.",
    offerings: [
      "Short-Form & Long-Form Editing",
      "Mobile Videography",
      "Social Media Optimization",
      "Story-Driven Visual Sequencing",
    ],
    cta: "Discuss Your Project",
    reversed: true,
    imageFile: "amara-editing.jpg",
    imageAlt: "Amara at her editing desk",
  },
  {
    icon: <SupportIcon />,
    title: "Creator & Brand Support",
    description:
      "Behind every great creator is a system that works. We help reduce editing pressure and bring structure to your creative workflow.",
    offerings: [
      "Editing Workflow Relief",
      "Post-Production for Videographers",
      "Visual Storytelling for Brands",
    ],
    cta: "Let's Simplify Your Workflow",
    reversed: false,
    imageFile: "amara-camera.jpg",
    imageAlt: "Amara shooting content",
  },
];

const personas = [
  {
    title: "Content Creators",
    description:
      "Overwhelmed by editing? We take that weight off so you can focus on creating.",
  },
  {
    title: "Mobile Videographers",
    description:
      "Need reliable post-production? We bring structure and polish to your raw footage.",
  },
  {
    title: "Brands",
    description:
      "Want consistent visual storytelling? We help you look as good as your work deserves.",
  },
];

// ── page ──────────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  const images = useSiteImages();
  return (
    <>
      {/* ──────────────────── HERO ──────────────────── */}
      <section className="py-20 md:py-36 px-4 bg-cream text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-3xl mx-auto"
        >
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-xs font-semibold tracking-[0.25em] uppercase text-gold mb-6"
          >
            Services
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="font-playfair text-4xl sm:text-5xl md:text-6xl font-bold text-dark-green leading-tight"
          >
            What We Bring to the Table
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-base md:text-lg text-forest-green/75 mt-6 leading-relaxed max-w-2xl mx-auto"
          >
            Preama Foods, visual storytelling, and creative support, all
            built on one principle: excellence through intention.
          </motion.p>
        </motion.div>
      </section>

      {/* ───────────────── SERVICE BLOCKS ───────────────── */}
      {serviceBlocks.map((service, index) => (
        <section
          key={service.title}
          className={`py-16 md:py-24 px-4 ${index % 2 === 0 ? "bg-cream" : "bg-white"}`}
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
                  className="w-14 h-14 rounded-xl bg-cream flex items-center justify-center text-forest-green mb-6 border border-forest-green/10"
                >
                  {service.icon}
                </motion.div>

                <motion.h2
                  variants={fadeUp}
                  className="font-playfair text-3xl md:text-4xl font-bold text-dark-green mb-4 leading-snug"
                >
                  {service.title}
                </motion.h2>

                <motion.p
                  variants={fadeUp}
                  className="font-dm-sans text-base text-forest-green/75 leading-relaxed mb-8"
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
                      className="font-dm-sans text-xs font-medium px-4 py-2 rounded-full border border-forest-green/20 text-forest-green bg-cream hover:border-light-gold hover:text-light-gold transition-colors duration-200 cursor-default"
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
                    className="inline-block bg-gold text-dark-green font-dm-sans font-semibold px-8 py-4 rounded-full hover:bg-light-gold transition-colors duration-300"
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
                    src={img(images, service.imageFile)}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    unoptimized
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* ─────────────── WHO WE WORK WITH ───────────────── */}
      <section className="py-16 md:py-24 px-4 bg-[#EDE7D6]">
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
              Who We Work With
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-dm-sans text-forest-green/65 text-sm md:text-base"
            >
              If any of these sound like you, we should talk.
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
                  className="h-full p-8 rounded-2xl border border-forest-green/15 bg-white hover:border-light-gold hover:shadow-2xl hover:shadow-forest-green/10 transition-colors duration-300 group"
                >
                  <h3 className="font-playfair text-xl text-dark-green mb-3 group-hover:text-forest-green transition-colors duration-300">
                    {persona.title}
                  </h3>
                  <p className="font-dm-sans text-sm text-forest-green/65 leading-relaxed">
                    {persona.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─────────────────── CTA BANNER ─────────────────── */}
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
            Let&apos;s build something worth watching.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-cream/80 mt-4 text-base md:text-lg"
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
