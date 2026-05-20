"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";

interface MenuItem {
  name: string;
  price: string;
}

interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

interface SiteImage {
  filename: string;
  label: string;
}

const IMAGE_LABELS: Record<string, string> = {
  "amara-portrait.jpg": "About Page / Services - Portrait",
  "amara-editing.jpg": "About Page - Editing",
  "amara-camera.jpg": "About / Services - Camera",
  "preama-box.jpg": "Home / Preama Bites - Meal Box",
  "preama-menu.jpg": "Legacy - Menu Image",
  "preama-pricelist.jpg": "Legacy - Price List",
  "preama-logo.png": "Navbar - Logo",
};

const AUTH_KEY = "preama-admin-auth";

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState<"menu" | "images">("menu");

  useEffect(() => {
    if (sessionStorage.getItem(AUTH_KEY) === "true") setAuthed(true);
  }, []);

  const handleLogin = () => {
    if (password === "preama2026") {
      sessionStorage.setItem(AUTH_KEY, "true");
      setAuthed(true);
      setLoginError("");
    } else {
      setLoginError("Wrong password. Try again.");
    }
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Admin Login</h1>
          <p className="text-sm text-gray-500 mb-6">Enter the admin password to continue.</p>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 mb-3"
          />
          {loginError && (
            <p className="text-red-600 text-sm mb-3">{loginError}</p>
          )}
          <button
            onClick={handleLogin}
            className="w-full bg-gray-900 text-white font-medium py-3 rounded-lg hover:bg-gray-800 transition-colors"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-bold text-gray-900">Preama Admin</h1>
          <button
            onClick={() => {
              sessionStorage.removeItem(AUTH_KEY);
              setAuthed(false);
              setPassword("");
            }}
            className="text-sm text-gray-500 hover:text-red-600 transition-colors"
          >
            Logout
          </button>
        </div>
        <div className="max-w-5xl mx-auto px-4 flex gap-1">
          <TabButton active={tab === "menu"} onClick={() => setTab("menu")}>
            Menu Manager
          </TabButton>
          <TabButton active={tab === "images"} onClick={() => setTab("images")}>
            Image Manager
          </TabButton>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        {tab === "menu" ? <MenuManager /> : <ImageManager />}
      </main>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
        active
          ? "border-gray-900 text-gray-900"
          : "border-transparent text-gray-500 hover:text-gray-700"
      }`}
    >
      {children}
    </button>
  );
}

// ── Menu Manager ─────────────────────────────────────────────────────────────

function MenuManager() {
  const [menu, setMenu] = useState<MenuCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");
  const [newCatLabel, setNewCatLabel] = useState("");
  const [showNewCat, setShowNewCat] = useState(false);

  useEffect(() => {
    fetch("/api/menu")
      .then((r) => r.json())
      .then((data) => {
        setMenu(data);
        setLoading(false);
      });
  }, []);

  const save = async () => {
    setSaving(true);
    setStatus("");
    const res = await fetch("/api/menu", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": "preama2026",
      },
      body: JSON.stringify(menu),
    });
    setSaving(false);
    if (res.ok) {
      setStatus("Saved successfully!");
      setTimeout(() => setStatus(""), 3000);
    } else {
      setStatus("Save failed. Try again.");
    }
  };

  const updateItem = (catIdx: number, itemIdx: number, field: "name" | "price", value: string) => {
    setMenu((prev) => {
      const copy = JSON.parse(JSON.stringify(prev)) as MenuCategory[];
      copy[catIdx].items[itemIdx][field] = value;
      return copy;
    });
  };

  const deleteItem = (catIdx: number, itemIdx: number) => {
    setMenu((prev) => {
      const copy = JSON.parse(JSON.stringify(prev)) as MenuCategory[];
      copy[catIdx].items.splice(itemIdx, 1);
      return copy;
    });
  };

  const addItem = (catIdx: number) => {
    setMenu((prev) => {
      const copy = JSON.parse(JSON.stringify(prev)) as MenuCategory[];
      copy[catIdx].items.push({ name: "New Item", price: "₦0" });
      return copy;
    });
  };

  const updateCategoryLabel = (catIdx: number, label: string) => {
    setMenu((prev) => {
      const copy = JSON.parse(JSON.stringify(prev)) as MenuCategory[];
      copy[catIdx].label = label;
      return copy;
    });
  };

  const deleteCategory = (catIdx: number) => {
    if (!confirm(`Delete "${menu[catIdx].label}" and all its items?`)) return;
    setMenu((prev) => {
      const copy = [...prev];
      copy.splice(catIdx, 1);
      return copy;
    });
  };

  const addCategory = () => {
    const label = newCatLabel.trim();
    if (!label) return;
    const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    setMenu((prev) => [...prev, { id, label, items: [] }]);
    setNewCatLabel("");
    setShowNewCat(false);
  };

  if (loading) {
    return <p className="text-gray-500 text-sm py-8 text-center">Loading menu...</p>;
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={save}
            disabled={saving}
            className="bg-blue-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
          {status && (
            <span className={`text-sm ${status.includes("success") ? "text-green-600" : "text-red-600"}`}>
              {status}
            </span>
          )}
        </div>
        <button
          onClick={() => setShowNewCat(!showNewCat)}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
        >
          + Add Category
        </button>
      </div>

      {showNewCat && (
        <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6 flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Category name (e.g. Desserts)"
            value={newCatLabel}
            onChange={(e) => setNewCatLabel(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addCategory()}
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex gap-2">
            <button
              onClick={addCategory}
              className="bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              Create
            </button>
            <button
              onClick={() => { setShowNewCat(false); setNewCatLabel(""); }}
              className="text-sm text-gray-500 hover:text-gray-700 px-3 py-2 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {menu.map((cat, catIdx) => (
          <div key={cat.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between gap-2">
              <input
                type="text"
                value={cat.label}
                onChange={(e) => updateCategoryLabel(catIdx, e.target.value)}
                className="font-semibold text-gray-900 bg-transparent border-none focus:outline-none focus:ring-0 text-sm flex-1 min-w-0"
              />
              <button
                onClick={() => deleteCategory(catIdx)}
                className="text-xs text-red-500 hover:text-red-700 font-medium shrink-0 transition-colors"
              >
                Delete Category
              </button>
            </div>
            <div className="divide-y divide-gray-100">
              {cat.items.map((item, itemIdx) => (
                <div
                  key={itemIdx}
                  className="flex items-center gap-2 px-4 py-2.5 group"
                >
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => updateItem(catIdx, itemIdx, "name", e.target.value)}
                    className="flex-1 text-sm text-gray-800 bg-transparent border border-transparent rounded px-2 py-1 focus:outline-none focus:border-blue-400 focus:bg-white hover:border-gray-300 min-w-0 transition-colors"
                  />
                  <input
                    type="text"
                    value={item.price}
                    onChange={(e) => updateItem(catIdx, itemIdx, "price", e.target.value)}
                    className="w-28 sm:w-32 text-sm text-gray-800 bg-transparent border border-transparent rounded px-2 py-1 text-right focus:outline-none focus:border-blue-400 focus:bg-white hover:border-gray-300 shrink-0 transition-colors"
                  />
                  <button
                    onClick={() => deleteItem(catIdx, itemIdx)}
                    className="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 focus:opacity-100 p-1 shrink-0 transition-opacity"
                    aria-label="Delete item"
                  >
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                      <path
                        fillRule="evenodd"
                        d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.519.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
            <div className="px-4 py-2.5 border-t border-gray-100">
              <button
                onClick={() => addItem(catIdx)}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors"
              >
                + Add Item
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Image Manager ────────────────────────────────────────────────────────────

function ImageManager() {
  const [images, setImages] = useState<SiteImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState<string | null>(null);
  const [preview, setPreview] = useState<{ filename: string; url: string } | null>(null);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceTarget = useRef<string>("");

  const bustCache = useCallback(() => Date.now(), []);

  useEffect(() => {
    fetch("/api/images")
      .then((r) => r.json())
      .then((files: string[]) => {
        setImages(
          files.map((f) => ({
            filename: f,
            label: IMAGE_LABELS[f] || f,
          }))
        );
        setLoading(false);
      });
  }, []);

  const openFilePicker = (filename: string) => {
    replaceTarget.current = filename;
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview({ filename: replaceTarget.current, url });
    setPendingFile(file);
    e.target.value = "";
  };

  const confirmUpload = async () => {
    if (!pendingFile || !preview) return;
    setUploading(preview.filename);
    setStatus("");

    const formData = new FormData();
    formData.append("file", pendingFile);
    formData.append("filename", preview.filename);

    const res = await fetch("/api/images", {
      method: "POST",
      headers: { "x-admin-password": "preama2026" },
      body: formData,
    });

    setUploading(null);
    URL.revokeObjectURL(preview.url);
    setPreview(null);
    setPendingFile(null);

    if (res.ok) {
      setImages((prev) => [...prev]);
      setStatus(`Replaced ${preview.filename} successfully!`);
      setTimeout(() => setStatus(""), 3000);
    } else {
      setStatus("Upload failed. Try again.");
    }
  };

  const cancelPreview = () => {
    if (preview) URL.revokeObjectURL(preview.url);
    setPreview(null);
    setPendingFile(null);
  };

  if (loading) {
    return <p className="text-gray-500 text-sm py-8 text-center">Loading images...</p>;
  }

  return (
    <div>
      {status && (
        <div className={`mb-4 px-4 py-2.5 rounded-lg text-sm ${status.includes("success") ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {status}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      {preview && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6">
            <h3 className="font-semibold text-gray-900 mb-1">Replace {preview.filename}</h3>
            <p className="text-sm text-gray-500 mb-4">Preview the new image before confirming.</p>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gray-100 mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview.url}
                alt="Preview"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex gap-3">
              <button
                onClick={confirmUpload}
                disabled={uploading !== null}
                className="flex-1 bg-blue-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {uploading ? "Uploading..." : "Confirm Replace"}
              </button>
              <button
                onClick={cancelPreview}
                className="flex-1 border border-gray-300 text-gray-700 text-sm font-medium py-2.5 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {images.map((img) => (
          <div
            key={img.filename}
            className="bg-white border border-gray-200 rounded-lg overflow-hidden"
          >
            <div className="relative aspect-[4/3] bg-gray-100">
              <Image
                src={`/images/${img.filename}?v=${bustCache()}`}
                alt={img.label}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
                unoptimized
              />
            </div>
            <div className="p-3">
              <p className="text-xs font-medium text-gray-500 mb-0.5">{img.filename}</p>
              <p className="text-sm font-semibold text-gray-900 mb-3">{img.label}</p>
              <button
                onClick={() => openFilePicker(img.filename)}
                disabled={uploading !== null}
                className="w-full text-sm font-medium text-blue-600 border border-blue-200 rounded-lg py-2 hover:bg-blue-50 disabled:opacity-50 transition-colors"
              >
                Replace Image
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
