"use client";

import { useState, useEffect } from "react";
import { DEFAULT_IMAGES, type ImageMap } from "@/data/siteImages";

let cache: ImageMap | null = null;
let pending: Promise<ImageMap> | null = null;

function fetchMapping(): Promise<ImageMap> {
  if (!pending) {
    pending = fetch("/api/site-images")
      .then((r) => (r.ok ? r.json() : DEFAULT_IMAGES))
      .catch(() => DEFAULT_IMAGES);
  }
  return pending;
}

export function useSiteImages(): ImageMap {
  const [images, setImages] = useState<ImageMap>(cache ?? DEFAULT_IMAGES);

  useEffect(() => {
    if (cache) {
      setImages(cache);
      return;
    }
    fetchMapping().then((data) => {
      cache = data;
      setImages(data);
    });
  }, []);

  return images;
}

export function img(map: ImageMap, filename: string): string {
  return map[filename] ?? `/images/${filename}`;
}
