export interface ImageSlot {
  filename: string;
  label: string;
  usedOn: string;
}

export const IMAGE_SLOTS: ImageSlot[] = [
  { filename: "amara-portrait.jpg", label: "Portrait", usedOn: "About Page" },
  { filename: "amara-cooking.jpg", label: "Cooking", usedOn: "Services (Preama Foods)" },
  { filename: "amara-editing.jpg", label: "Editing Desk", usedOn: "About Page, Services (Video)" },
  { filename: "amara-camera.jpg", label: "Camera Shot", usedOn: "About Page, Services (Support), Home" },
  { filename: "preama-box.jpg", label: "Meal Box", usedOn: "Home, Preama Bites" },
  { filename: "preama-logo.png", label: "Logo", usedOn: "Navbar" },
  { filename: "preama-menu.jpg", label: "Menu Image (Legacy)", usedOn: "None" },
  { filename: "preama-pricelist.jpg", label: "Price List (Legacy)", usedOn: "None" },
];

export type ImageMap = Record<string, string>;

export const DEFAULT_IMAGES: ImageMap = Object.fromEntries(
  IMAGE_SLOTS.map((s) => [s.filename, `/images/${s.filename}`])
);
