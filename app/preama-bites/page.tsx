"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import siteConfig from "@/data/siteConfig";
import { useSiteImages, img } from "@/hooks/useSiteImages";

interface MenuItem {
  name: string;
  price: string;
}

interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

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
  const images = useSiteImages();
  const [menu, setMenu] = useState<MenuCategory[]>([]);
  const [activeTab, setActiveTab] = useState("");
  const [menuLoading, setMenuLoading] = useState(true);

  useEffect(() => {
    fetch("/api/menu")
      .then((r) => r.json())
      .then((data: MenuCategory[]) => {
        setMenu(data);
        if (data.length > 0) setActiveTab(data[0].id);
        setMenuLoading(false);
      });
  }, []);

  const activeCategory = menu.find((c) => c.id === activeTab);

  return (
    <>
      {/* ──────────────────── HERO ──────────────────── */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4 bg-dark-green overflow-hidden">
        {/* Warm glow, radial blob centered behind headline */}
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full blur-3xl opacity-25"
          style={{
            background:
              "radial-gradient(ellipse at center, #C9A84C 0%, #1B3A1E 50%, transparent 80%)",
          }}
        />

        {/* Decorative rings */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="w-[380px] h-[380px] rounded-full border border-cream/[0.06]" />
          <div className="absolute w-[620px] h-[620px] rounded-full border border-cream/[0.03]" />
          <div className="absolute w-[860px] h-[860px] rounded-full border border-cream/[0.02]" />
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
            className="font-dm-sans text-xs font-semibold tracking-[0.3em] uppercase text-gold mb-8"
          >
            A Food Bistro Brand by {siteConfig.siteName}
          </motion.p>

          {/* Main headline */}
          <motion.h1
            variants={fadeUp}
            className="font-playfair text-5xl sm:text-7xl md:text-8xl font-bold text-cream leading-none tracking-tight"
          >
            Preama Bites
          </motion.h1>

          {/* Decorative rule */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-3 justify-center my-8"
          >
            <div className="w-14 h-px bg-light-gold/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-light-gold/60" />
            <div className="w-14 h-px bg-light-gold/40" />
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-lg md:text-xl text-cream/70 italic tracking-wide"
          >
            Where comfort meets craft.
          </motion.p>
        </motion.div>
      </section>

      {/* ────────────────── THE STORY ───────────────────── */}
      <section className="py-16 md:py-24 px-4 bg-cream">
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
                className="font-playfair text-3xl md:text-4xl font-bold text-dark-green mb-6 leading-snug"
              >
                More Than a Meal
              </motion.h2>
              <motion.p
                variants={fadeUp}
                className="font-dm-sans text-base text-forest-green/75 leading-relaxed mb-6"
              >
                Preama Bites is a food bistro brand built on one belief: that
                every plate tells a story. We blend comfort food with creative
                cuisine, turning everyday meals into intentional experiences.
                Every dish is curated for quality, crafted for presentation, and
                rooted in the flavors of Nigerian cuisine with a creative twist.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="font-dm-sans text-base text-forest-green/75 leading-relaxed"
              >
                Preama Bites is growing into a recognizable food lifestyle
                experience, one plate at a time.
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
                  src={img(images, "preama-box.jpg")}
                  alt="Preama Bites meal box"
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

      {/* ────────────── WHAT WE OFFER ──────────────── */}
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
              className="font-playfair text-3xl md:text-4xl text-dark-green mb-4"
            >
              What We Bring to Your Table
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-dm-sans text-forest-green/65 text-sm md:text-base"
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
                  className="h-full p-8 rounded-2xl border border-forest-green/15 bg-cream hover:border-gold hover:shadow-xl hover:shadow-gold/10 transition-colors duration-300 group"
                >
                  <div className="w-8 h-0.5 bg-gold/30 group-hover:bg-gold group-hover:w-12 transition-all duration-300 mb-5 rounded-full" />
                  <h3 className="font-playfair text-xl text-dark-green mb-3 group-hover:text-gold transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="font-dm-sans text-sm text-forest-green/65 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ────────────── MENU & PRICING ──────────────── */}
      <section className="py-16 md:py-24 px-4 bg-cream">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            variants={stagger}
            className="text-center mb-10 md:mb-14"
          >
            <motion.h2
              variants={fadeUp}
              className="font-playfair text-3xl md:text-4xl text-dark-green mb-3"
            >
              Our Menu &amp; Pricing
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="font-dm-sans text-forest-green/65 text-sm md:text-base"
            >
              Take a look at what we have on offer.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={vp}
            variants={fadeUp}
          >
            {menuLoading ? (
              <p className="text-center text-forest-green/50 text-sm py-8">Loading menu...</p>
            ) : menu.length === 0 ? (
              <p className="text-center text-forest-green/50 text-sm py-8">Menu coming soon.</p>
            ) : (
              <>
                {/* Tab bar */}
                <div className="flex flex-wrap gap-2 justify-center mb-10">
                  {menu.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveTab(category.id)}
                      className={`font-dm-sans text-xs sm:text-sm font-medium px-4 py-2 rounded-full border transition-all duration-200 ${
                        activeTab === category.id
                          ? "bg-gold text-dark-green border-gold"
                          : "bg-white text-forest-green border-forest-green/20 hover:border-gold hover:text-gold"
                      }`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>

                {/* Menu items */}
                {activeCategory && (
                  <div className="bg-white rounded-2xl border border-forest-green/10 overflow-hidden shadow-sm">
                    <div className="px-6 py-4 border-b border-forest-green/10 bg-dark-green">
                      <h3 className="font-playfair text-lg md:text-xl text-cream font-bold">
                        {activeCategory.label}
                      </h3>
                    </div>

                    <div className="divide-y divide-forest-green/10">
                      {activeCategory.items.map((item, idx) => (
                        <div
                          key={`${activeCategory.id}-${idx}`}
                          className="flex items-center justify-between px-6 py-4 hover:bg-cream/50 transition-colors duration-150"
                        >
                          <span className="font-dm-sans text-sm md:text-base text-dark-green">
                            {item.name}
                          </span>
                          <span className="font-dm-sans text-sm md:text-base font-semibold text-gold whitespace-nowrap ml-4">
                            {item.price}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Order CTA */}
                    <div className="px-6 py-5 border-t border-forest-green/10 bg-cream/30">
                      <a
                        href={siteConfig.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-dm-sans font-semibold px-6 py-3.5 rounded-xl hover:bg-[#1fb855] transition-colors duration-300 shadow-md shadow-[#25D366]/20"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Order via WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </>
            )}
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
            Hungry for something meaningful?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="font-dm-sans text-cream/80 mt-4 text-base md:text-lg"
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
              className="bg-gold text-dark-green font-dm-sans font-semibold px-8 py-4 rounded-full hover:bg-light-gold transition-colors duration-300 w-full sm:w-auto"
            >
              Order via WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.phone}`}
              className="border-2 border-cream text-cream font-dm-sans font-semibold px-8 py-4 rounded-full hover:bg-cream hover:text-forest-green transition-colors duration-300 w-full sm:w-auto"
            >
              Call to Order
            </a>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
