"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Edit3,
  Eye,
  EyeOff,
  ImagePlus,
  KeyRound,
  Loader2,
  Lock,
  LogOut,
  Plus,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { Toaster } from "@/app/components/ui/sonner";
import logoImg from "@/imports/IMG-20260704-WA0001.jpg";
// import Link from "next/link"
import {
  formatUsdPrice,
  getPropertyTypeLabel,
  getStatusLabel,
} from "@/lib/format";

const G = "#F0A500";
const DARK = "#080808";

const EMPTY_FORM = {
  title: "",
  location: "",
  property_type: "sale",
  status: "available",
  price: "",
  original_price: "",
  price_period: "",
  beds: "",
  baths: "",
  area_sqm: "",
  tag: "Featured",
  description: "",
  is_featured: false,
  existingImageUrls: [],
  externalUrlInput: "",
};

function LoginScreen({ onSuccess }) {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed.");
        return;
      }
      onSuccess(data.user);
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full bg-[#111] border text-white px-4 py-3 text-sm outline-none placeholder-white/25 transition-colors focus:border-[#F0A500]";

  return (
    <div
      className="min-h-screen flex flex-col justify-center items-center px-6 py-12"
      style={{ background: DARK, fontFamily: "'Jost', sans-serif" }}
    >
      <div
        className="w-full max-w-md p-8 sm:p-10"
        style={{
          background: "#0d0d0d",
          border: "1px solid rgba(240,165,0,0.22)",
        }}
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <ImageWithFallback
              src={logoImg}
              alt="Home Deals Daily"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <div className="text-white font-bold text-sm tracking-wide">
                Home<span style={{ color: G }}>Deals</span>Daily
              </div>
              <div className="text-white/40 text-[9px] tracking-[0.25em] uppercase">
                Owner Console
              </div>
            </div>
          </div>
          <Link
            href="/"
            className="text-white/45 hover:text-white text-xs flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft size={13} /> Site
          </Link>
        </div>

        <div className="flex items-center gap-2.5 mb-2">
          <Lock size={14} style={{ color: G }} />
          <span
            className="text-[10px] tracking-[0.26em] uppercase font-semibold"
            style={{ color: G }}
          >
            Admin Authentication
          </span>
        </div>
        <h1
          className="text-white text-2xl mb-2"
          style={{ fontFamily: "'Tenor Sans', serif" }}
        >
          Sign In to Dashboard
        </h1>
        <p className="text-white/45 text-sm mb-7">
          Manage property listings, pricing, featured placements, and photos.
        </p>

        {error && (
          <div
            className="mb-5 px-4 py-3 text-xs text-red-300"
            style={{
              background: "rgba(212,24,61,0.12)",
              border: "1px solid rgba(212,24,61,0.4)",
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-white/40 text-[10px] tracking-[0.22em] uppercase mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              required
              className={inputClass}
              style={{ borderColor: "rgba(255,255,255,0.1)" }}
            />
          </div>

          <div>
            <label className="block text-white/40 text-[10px] tracking-[0.22em] uppercase mb-2">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                className={`${inputClass} pr-11`}
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 text-[11px] tracking-[0.2em] uppercase font-bold flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-50"
            style={{ background: G, color: DARK }}
          >
            {loading ? (
              <>
                <Loader2 size={14} className="animate-spin" /> Signing In...
              </>
            ) : (
              "Sign In"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

function ChangePasswordModal({ onClose }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }

    setSaving(true);
    try {
      const response = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Failed to change password.");
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setSuccess("Password changed successfully.");
    } catch {
      setError("Network error while changing password.");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full bg-[#111] border border-white/10 text-white px-4 py-3 text-sm outline-none placeholder-white/25 transition-colors focus:border-[#F0A500]";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-8"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="change-password-title"
        className="w-full max-w-md p-6 sm:p-8"
        style={{
          background: "#0d0d0d",
          border: "1px solid rgba(240,165,0,0.22)",
        }}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-[#F0A500] mb-2">
              <KeyRound size={15} />
              <span className="text-[10px] tracking-[0.22em] uppercase font-semibold">
                Account Security
              </span>
            </div>
            <h2
              id="change-password-title"
              className="text-white text-xl"
              style={{ fontFamily: "'google-sans', serif" }}
            >
              Change Password
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="text-white/50 hover:text-white disabled:opacity-50"
            aria-label="Close change password dialog"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-white/45 text-sm mb-6">
          Confirm your current password, then choose a new password of 8 to 128
          characters.
        </p>

        {error && (
          <div
            role="alert"
            className="mb-4 px-4 py-3 text-xs text-red-300"
            style={{
              background: "rgba(212,24,61,0.12)",
              border: "1px solid rgba(212,24,61,0.4)",
            }}
          >
            {error}
          </div>
        )}
        {success && (
          <div
            role="status"
            className="mb-4 px-4 py-3 text-xs text-emerald-300"
            style={{
              background: "rgba(16,185,129,0.1)",
              border: "1px solid rgba(16,185,129,0.35)",
            }}
          >
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="current-admin-password"
              className="block text-white/50 text-[10px] tracking-[0.18em] uppercase mb-2"
            >
              Current Password
            </label>
            <input
              id="current-admin-password"
              type="password"
              autoComplete="current-password"
              required
              maxLength={128}
              value={currentPassword}
              onChange={(event) => setCurrentPassword(event.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="new-admin-password"
              className="block text-white/50 text-[10px] tracking-[0.18em] uppercase mb-2"
            >
              New Password
            </label>
            <input
              id="new-admin-password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              maxLength={128}
              value={newPassword}
              onChange={(event) => setNewPassword(event.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="confirm-admin-password"
              className="block text-white/50 text-[10px] tracking-[0.18em] uppercase mb-2"
            >
              Confirm New Password
            </label>
            <input
              id="confirm-admin-password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              maxLength={128}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className={inputClass}
            />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="px-4 py-2.5 text-[10px] tracking-[0.16em] uppercase font-semibold text-white/60 hover:text-white disabled:opacity-50"
              style={{ border: "1px solid rgba(255,255,255,0.12)" }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2.5 text-[10px] tracking-[0.16em] uppercase font-bold flex items-center gap-2 disabled:opacity-50"
              style={{ background: G, color: DARK }}
            >
              {saving ? (
                <>
                  <Loader2 size={13} className="animate-spin" /> Updating...
                </>
              ) : (
                "Update Password"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DealFormModal({ deal, onClose, onSaved }) {
  const isEditing = Boolean(deal);
  const [form, setForm] = useState(() =>
    deal
      ? {
          title: deal.title || "",
          location: deal.location || "",
          property_type: deal.property_type || "sale",
          status: deal.status || "available",
          price: deal.price !== undefined && deal.price !== null ? String(deal.price) : "",
          original_price:
            deal.original_price !== undefined && deal.original_price !== null
              ? String(deal.original_price)
              : "",
          price_period: deal.price_period || "",
          beds: deal.beds !== undefined && deal.beds !== null ? String(deal.beds) : "",
          baths: deal.baths !== undefined && deal.baths !== null ? String(deal.baths) : "",
          area_sqm:
            deal.area_sqm !== undefined && deal.area_sqm !== null
              ? String(deal.area_sqm)
              : "",
          tag: deal.tag || "Featured",
          description: deal.description || "",
          is_featured: Boolean(deal.is_featured),
          existingImageUrls: Array.isArray(deal.image_urls) ? [...deal.image_urls] : [],
          externalUrlInput: "",
        }
      : { ...EMPTY_FORM }
  );

  const [newFiles, setNewFiles] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      newFiles.forEach((item) => URL.revokeObjectURL(item.preview));
    };
  }, [newFiles]);

  function handleField(name, value) {
    setForm((prev) => {
      const next = { ...prev, [name]: value };
      if (name === "property_type" && !isEditing) {
        next.price_period = value === "sale" ? "" : "/mo";
      }
      return next;
    });
  }

  function handleFileSelect(e) {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;
    const mapped = selected.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setNewFiles((prev) => [...prev, ...mapped]);
    e.target.value = "";
  }

  function removeExistingUrl(index) {
    setForm((prev) => ({
      ...prev,
      existingImageUrls: prev.existingImageUrls.filter((_, i) => i !== index),
    }));
  }

  function removeNewFile(index) {
    setNewFiles((prev) => {
      const removed = prev[index];
      if (removed) URL.revokeObjectURL(removed.preview);
      return prev.filter((_, i) => i !== index);
    });
  }

  function addExternalUrl() {
    const url = form.externalUrlInput.trim();
    if (!url) return;
    if (!url.startsWith("https://") && !url.startsWith("http://")) {
      setError("Image URL must start with http:// or https://");
      return;
    }
    setError("");
    setForm((prev) => ({
      ...prev,
      existingImageUrls: [...prev.existingImageUrls, url],
      externalUrlInput: "",
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      const body = new FormData();
      body.append("title", form.title);
      body.append("location", form.location);
      body.append("property_type", form.property_type);
      body.append("status", form.status);
      body.append("price", form.price);
      body.append("original_price", form.original_price);
      body.append("price_period", form.price_period);
      body.append("beds", form.beds);
      body.append("baths", form.baths);
      body.append("area_sqm", form.area_sqm);
      body.append("tag", form.tag);
      body.append("description", form.description);
      body.append("is_featured", String(form.is_featured));
      body.append("existingImageUrls", JSON.stringify(form.existingImageUrls));

      for (const item of newFiles) {
        body.append("images", item.file);
      }

      const url = isEditing ? `/api/deals/${deal.id}` : "/api/deals";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, { method, body });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save listing.");
        return;
      }

      onSaved(data.deal);
      toast.success(isEditing ? "Property updated." : "Property added.");
    } catch {
      setError("Network error while saving listing.");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full bg-[#111] border text-white px-3.5 py-2.5 text-sm outline-none placeholder-white/25 focus:border-[#F0A500] transition-colors";
  const labelClass =
    "block text-white/45 text-[10px] tracking-[0.2em] uppercase mb-1.5";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
      style={{ background: "rgba(0,0,0,0.82)" }}
    >
      <div
        className="w-full max-w-3xl my-8 overflow-hidden"
        style={{
          background: "#0d0d0d",
          border: "1px solid rgba(240,165,0,0.28)",
        }}
      >
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
        >
          <div>
            <div
              className="text-[10px] tracking-[0.24em] uppercase font-semibold mb-1"
              style={{ color: G }}
            >
              {isEditing ? `Editing Listing #${deal.id}` : "New Property Deal"}
            </div>
            <h2
              className="text-white text-xl"
              style={{ fontFamily: "'Tenor Sans', serif" }}
            >
              {isEditing ? deal.title : "Add New Property"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/50 hover:text-white p-1.5"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {error && (
            <div
              className="px-4 py-3 text-xs text-red-300"
              style={{
                background: "rgba(212,24,61,0.12)",
                border: "1px solid rgba(212,24,61,0.4)",
              }}
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass}>Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => handleField("title", e.target.value)}
                placeholder="e.g. Kimihurura Luxury Villa"
                className={inputClass}
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              />
            </div>
            <div>
              <label className={labelClass}>Location *</label>
              <input
                type="text"
                required
                value={form.location}
                onChange={(e) => handleField("location", e.target.value)}
                placeholder="e.g. Kimihurura, Kigali"
                className={inputClass}
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Property Type *</label>
              <select
                value={form.property_type}
                onChange={(e) => handleField("property_type", e.target.value)}
                className={inputClass}
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              >
                <option value="sale">For Sale</option>
                <option value="rent">For Rent</option>
                <option value="commercial">Commercial</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Status</label>
              <select
                value={form.status}
                onChange={(e) => handleField("status", e.target.value)}
                className={inputClass}
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              >
                <option value="available">Available</option>
                <option value="sold">Sold</option>
                <option value="rented">Rented</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Badge Tag</label>
              <input
                type="text"
                value={form.tag}
                onChange={(e) => handleField("tag", e.target.value)}
                placeholder="Premium / Featured / Exclusive"
                className={inputClass}
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Price (USD) *</label>
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={form.price}
                onChange={(e) => handleField("price", e.target.value)}
                placeholder="850000"
                className={inputClass}
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              />
            </div>
            <div>
              <label className={labelClass}>Original Price (Optional)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={form.original_price}
                onChange={(e) => handleField("original_price", e.target.value)}
                placeholder="920000"
                className={inputClass}
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              />
            </div>
            <div>
              <label className={labelClass}>Price Period</label>
              <select
                value={form.price_period}
                onChange={(e) => handleField("price_period", e.target.value)}
                className={inputClass}
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              >
                <option value="">One-time (Sale)</option>
                <option value="/mo">/mo (Monthly)</option>
                <option value="/night">/night (Airbnb)</option>
                <option value="/yr">/yr (Annual)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className={labelClass}>Bedrooms</label>
              <input
                type="number"
                min="0"
                value={form.beds}
                onChange={(e) => handleField("beds", e.target.value)}
                placeholder="5"
                className={inputClass}
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              />
            </div>
            <div>
              <label className={labelClass}>Bathrooms</label>
              <input
                type="number"
                min="0"
                value={form.baths}
                onChange={(e) => handleField("baths", e.target.value)}
                placeholder="4"
                className={inputClass}
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              />
            </div>
            <div>
              <label className={labelClass}>Area (m²)</label>
              <input
                type="number"
                min="1"
                value={form.area_sqm}
                onChange={(e) => handleField("area_sqm", e.target.value)}
                placeholder="480"
                className={inputClass}
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => handleField("description", e.target.value)}
              placeholder="Property highlights, amenities, neighborhood details..."
              className={`${inputClass} resize-none`}
              style={{ borderColor: "rgba(255,255,255,0.1)" }}
            />
          </div>

          <div className="flex items-center justify-between p-4" style={{ background: "#111", border: "1px solid rgba(255,255,255,0.08)" }}>
            <div>
              <div className="text-white text-sm font-medium">Featured Listing</div>
              <div className="text-white/40 text-xs">
                Featured listings are prioritized at the top of the homepage grid.
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleField("is_featured", !form.is_featured)}
              className="flex items-center gap-2 px-3.5 py-2 text-[10px] tracking-[0.18em] uppercase font-bold transition-colors"
              style={{
                background: form.is_featured ? G : "transparent",
                color: form.is_featured ? DARK : "rgba(255,255,255,0.6)",
                border: `1px solid ${form.is_featured ? G : "rgba(255,255,255,0.15)"}`,
              }}
            >
              <Star size={12} fill={form.is_featured ? DARK : "none"} />
              {form.is_featured ? "Featured" : "Not Featured"}
            </button>
          </div>

          <div>
            <label className={labelClass}>Property Photos (Cloudinary Upload)</label>
            <label
              className="flex flex-col items-center justify-center p-6 cursor-pointer transition-colors hover:border-[#F0A500]"
              style={{
                background: "#111",
                border: "1px dashed rgba(240,165,0,0.35)",
              }}
            >
              <ImagePlus size={22} style={{ color: G }} className="mb-2" />
              <span className="text-white text-sm font-medium">
                Click to upload property images
              </span>
              <span className="text-white/35 text-xs mt-1">
                JPEG, PNG, WebP, or AVIF up to 10 MB each (multiple files supported)
              </span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </label>

            <div className="flex gap-2 mt-3">
              <input
                type="url"
                value={form.externalUrlInput}
                onChange={(e) => handleField("externalUrlInput", e.target.value)}
                placeholder="Or paste an existing image URL (https://...)"
                className={inputClass}
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              />
              <button
                type="button"
                onClick={addExternalUrl}
                className="px-4 text-[10px] tracking-[0.18em] uppercase font-bold flex-shrink-0 text-white hover:text-[#F0A500] transition-colors"
                style={{ border: "1px solid rgba(255,255,255,0.15)" }}
              >
                Add URL
              </button>
            </div>

            {(form.existingImageUrls.length > 0 || newFiles.length > 0) && (
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mt-4">
                {form.existingImageUrls.map((url, idx) => (
                  <div
                    key={`existing-${idx}-${url}`}
                    className="relative group aspect-square overflow-hidden bg-[#111]"
                    style={{ border: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    <ImageWithFallback
                      src={url}
                      alt={`Property photo ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeExistingUrl(idx)}
                      className="absolute top-1.5 right-1.5 w-6 h-6 flex items-center justify-center bg-black/80 text-white hover:bg-red-600 transition-colors"
                      aria-label="Remove existing image"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
                {newFiles.map((item, idx) => (
                  <div
                    key={`new-${idx}-${item.preview}`}
                    className="relative group aspect-square overflow-hidden bg-[#111]"
                    style={{ border: `1px solid ${G}` }}
                  >
                    <img
                      src={item.preview}
                      alt={`Upload preview ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <span
                      className="absolute bottom-1 left-1 px-1.5 py-0.5 text-[8px] uppercase font-bold"
                      style={{ background: G, color: DARK }}
                    >
                      New
                    </span>
                    <button
                      type="button"
                      onClick={() => removeNewFile(idx)}
                      className="absolute top-1.5 right-1.5 w-6 h-6 flex items-center justify-center bg-black/80 text-white hover:bg-red-600 transition-colors"
                      aria-label="Remove pending upload"
                    >
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div
            className="flex items-center justify-end gap-3 pt-4"
            style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
          >
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="px-5 py-3 text-[11px] tracking-[0.16em] uppercase font-semibold text-white/60 hover:text-white"
              style={{ border: "1px solid rgba(255,255,255,0.12)" }}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3 text-[11px] tracking-[0.18em] uppercase font-bold flex items-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-50"
              style={{ background: G, color: DARK }}
            >
              {saving ? (
                <>
                  <Loader2 size={14} className="animate-spin" /> Saving...
                </>
              ) : (
                <>
                  <Check size={14} />{" "}
                  {isEditing ? "Save Changes" : "Create Listing"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  const [authChecking, setAuthChecking] = useState(true);
  const [user, setUser] = useState(null);
  const [deals, setDeals] = useState([]);
  const [loadingDeals, setLoadingDeals] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [modalOpen, setModalOpen] = useState(false);
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [editingDeal, setEditingDeal] = useState(null);
  const [deletingDeal, setDeletingDeal] = useState(null);
  const [deletingBusy, setDeletingBusy] = useState(false);

  async function checkAuth() {
    setAuthChecking(true);
    try {
      const res = await fetch("/api/auth/me", { cache: "no-store" });
      const data = await res.json();
      if (data.authenticated) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setAuthChecking(false);
    }
  }

  async function fetchDeals() {
    setLoadingDeals(true);
    setError("");
    try {
      const res = await fetch("/api/deals?all=true", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to load deals.");
        return;
      }
      setDeals(data.deals || []);
    } catch {
      setError("Network error while loading deals.");
    } finally {
      setLoadingDeals(false);
    }
  }

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (user) {
      fetchDeals();
    }
  }, [user]);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setDeals([]);
  }

  async function handleToggleFeatured(deal) {
    try {
      const res = await fetch(`/api/deals/${deal.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ is_featured: !deal.is_featured }),
      });
      const data = await res.json();
      if (res.ok && data.deal) {
        setDeals((prev) =>
          prev.map((d) => (d.id === deal.id ? data.deal : d))
        );
        toast.success(
          data.deal.is_featured
            ? "Property marked as featured."
            : "Property removed from featured."
        );
      }
    } catch {
      setError("Could not update featured status.");
    }
  }

  async function confirmDelete() {
    if (!deletingDeal) return;
    setDeletingBusy(true);
    try {
      const res = await fetch(`/api/deals/${deletingDeal.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to delete listing.");
        return;
      }
      setDeals((prev) => prev.filter((d) => d.id !== deletingDeal.id));
      setDeletingDeal(null);
      toast.success("Property deleted.");
    } catch {
      setError("Network error while deleting listing.");
    } finally {
      setDeletingBusy(false);
    }
  }

  const filteredDeals = useMemo(() => {
    const q = search.trim().toLowerCase();
    return deals.filter((d) => {
      if (typeFilter !== "all" && d.property_type !== typeFilter) return false;
      if (statusFilter !== "all" && d.status !== statusFilter) return false;
      if (q) {
        const hay = `${d.title} ${d.location} ${d.tag}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [deals, search, typeFilter, statusFilter]);

  const stats = useMemo(() => {
    const total = deals.length;
    const available = deals.filter((d) => d.status === "available").length;
    const featured = deals.filter((d) => d.is_featured).length;
    const closed = deals.filter((d) => d.status !== "available").length;
    return [
      { label: "Total Deals", value: total },
      { label: "Available", value: available },
      { label: "Featured", value: featured },
      { label: "Sold / Rented", value: closed },
    ];
  }, [deals]);

  if (authChecking) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: DARK, color: "#F5F5F0" }}
      >
        <Loader2 size={24} className="animate-spin" style={{ color: G }} />
      </div>
    );
  }

  if (!user) {
    return <LoginScreen onSuccess={(loggedInUser) => setUser(loggedInUser)} />;
  }

  return (
    <div
      className="min-h-screen text-[#F5F5F0]"
      style={{ background: DARK, fontFamily: "'Jost', sans-serif" }}
    >
      <header
        className="sticky top-0 z-30"
        style={{
          background: "rgba(8,8,8,0.97)",
          borderBottom: "1px solid rgba(240,165,0,0.18)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ImageWithFallback
              src={logoImg}
              alt="Home Deals Daily"
              className="w-10 h-10 rounded-full object-cover"
            />
            <Link href='/'>
              <div className="text-white font-bold text-[15px] tracking-wide">
                Home<span style={{ color: G }}>Deals</span> Admin
              </div>
              <div className="text-white/40 text-[9px] tracking-[0.26em] uppercase">
                Signed in as {user.username}
                {user.loginMethod === "master-key" && (
                  <span className="text-[#F0A500]"> · Master key login</span>
                )}
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setChangePasswordOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] tracking-[0.14em] uppercase font-semibold text-white/60 hover:text-white transition-colors"
              style={{ border: "1px solid rgba(255,255,255,0.12)" }}
            >
              <KeyRound size={13} />
              <span className="hidden sm:inline">Change Password</span>
            </button>
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-[11px] tracking-[0.14em] uppercase font-semibold text-white/70 hover:text-white transition-colors"
              style={{ border: "1px solid rgba(255,255,255,0.12)" }}
            >
              <ArrowLeft size={13} /> View Site
            </Link>
            <button
              type="button"
              onClick={() => {
                setEditingDeal(null);
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-[11px] tracking-[0.14em] uppercase font-bold transition-opacity hover:opacity-90"
              style={{ background: G, color: DARK }}
            >
              <Plus size={14} /> Add Deal
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[11px] tracking-[0.14em] uppercase font-semibold text-white/60 hover:text-white transition-colors"
              style={{ border: "1px solid rgba(255,255,255,0.12)" }}
            >
              <LogOut size={13} />
              <span className="hidden sm:inline">Logout</span>
            </button>
            
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div
              key={s.label}
              className="p-5"
              style={{
                background: "#0d0d0d",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <div
                className="text-3xl font-bold mb-1"
                style={{ color: G, fontFamily: "'Tenor Sans', serif" }}
              >
                {s.value}
              </div>
              <div className="text-white/40 text-[10px] tracking-[0.22em] uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <div
          className="p-4 mb-6 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between"
          style={{
            background: "#0d0d0d",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div className="relative flex-1">
            <Search
              size={14}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search listings by title, location, or tag..."
              className="w-full bg-[#111] border text-white pl-10 pr-4 py-2.5 text-sm outline-none placeholder-white/25 focus:border-[#F0A500]"
              style={{ borderColor: "rgba(255,255,255,0.1)" }}
            />
          </div>
          <div className="flex gap-3">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="bg-[#111] border text-white px-3.5 py-2.5 text-xs uppercase tracking-wider outline-none focus:border-[#F0A500]"
              style={{ borderColor: "rgba(255,255,255,0.1)" }}
            >
              <option value="all">All Types</option>
              <option value="sale">For Sale</option>
              <option value="rent">For Rent</option>
              <option value="commercial">Commercial</option>
            </select>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-[#111] border text-white px-3.5 py-2.5 text-xs uppercase tracking-wider outline-none focus:border-[#F0A500]"
              style={{ borderColor: "rgba(255,255,255,0.1)" }}
            >
              <option value="all">All Statuses</option>
              <option value="available">Available</option>
              <option value="sold">Sold</option>
              <option value="rented">Rented</option>
            </select>
          </div>
        </div>

        {error && (
          <div
            className="mb-6 px-4 py-3 text-sm text-red-300"
            style={{
              background: "rgba(212,24,61,0.12)",
              border: "1px solid rgba(212,24,61,0.4)",
            }}
          >
            {error}
          </div>
        )}

        {loadingDeals ? (
          <div
            className="py-20 flex flex-col items-center justify-center gap-3"
            style={{
              background: "#0d0d0d",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <Loader2 size={24} className="animate-spin" style={{ color: G }} />
            <span className="text-white/45 text-sm">Loading listings...</span>
          </div>
        ) : filteredDeals.length === 0 ? (
          <div
            className="py-20 text-center px-6"
            style={{
              background: "#0d0d0d",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <p
              className="text-white text-lg mb-2"
              style={{ fontFamily: "'Tenor Sans', serif" }}
            >
              No property deals found
            </p>
            <p className="text-white/40 text-sm mb-6">
              {deals.length === 0
                ? "Create your first property listing to publish it on the homepage."
                : "Try adjusting your search or filter criteria."}
            </p>
            {deals.length === 0 && (
              <button
                type="button"
                onClick={() => {
                  setEditingDeal(null);
                  setModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[11px] tracking-[0.16em] uppercase font-bold"
                style={{ background: G, color: DARK }}
              >
                <Plus size={14} /> Add First Deal
              </button>
            )}
          </div>
        ) : (
          <div
            className="overflow-x-auto"
            style={{
              background: "#0d0d0d",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr
                  className="text-[10px] tracking-[0.22em] uppercase text-white/40"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
                >
                  <th className="py-4 px-5 font-semibold">Property</th>
                  <th className="py-4 px-4 font-semibold">Type</th>
                  <th className="py-4 px-4 font-semibold">Price</th>
                  <th className="py-4 px-4 font-semibold">Status</th>
                  <th className="py-4 px-4 font-semibold">Featured</th>
                  <th className="py-4 px-5 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDeals.map((deal) => (
                  <tr
                    key={deal.id}
                    className="hover:bg-white/[0.02] transition-colors"
                    style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                  >
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-3.5 min-w-[240px]">
                        <div className="w-16 h-12 bg-[#111] flex-shrink-0 overflow-hidden">
                          <ImageWithFallback
                            src={deal.image_urls?.[0] || "/logo.jpg"}
                            alt={deal.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <div
                            className="text-white text-sm font-semibold"
                            style={{ fontFamily: "'Tenor Sans', serif" }}
                          >
                            {deal.title}
                          </div>
                          <div className="text-white/40 text-xs">
                            {deal.location}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className="inline-block px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase font-semibold text-white/75"
                        style={{
                          background: "#151515",
                          border: "1px solid rgba(255,255,255,0.08)",
                        }}
                      >
                        {getPropertyTypeLabel(deal.property_type)}
                      </span>
                    </td>
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div
                        className="text-sm font-bold"
                        style={{ color: G, fontFamily: "'Tenor Sans', serif" }}
                      >
                        {formatUsdPrice(deal.price)}
                        {deal.price_period}
                      </div>
                      {deal.original_price && deal.original_price > deal.price && (
                        <div className="text-white/35 text-xs line-through">
                          {formatUsdPrice(deal.original_price)}
                          {deal.price_period}
                        </div>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className="inline-block px-2.5 py-1 text-[10px] tracking-[0.16em] uppercase font-bold"
                        style={{
                          background:
                            deal.status === "available"
                              ? "rgba(34,197,94,0.14)"
                              : "rgba(255,255,255,0.08)",
                          color:
                            deal.status === "available"
                              ? "#4ade80"
                              : "rgba(255,255,255,0.55)",
                          border:
                            deal.status === "available"
                              ? "1px solid rgba(34,197,94,0.3)"
                              : "1px solid rgba(255,255,255,0.1)",
                        }}
                      >
                        {getStatusLabel(deal.status)}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(deal)}
                        className="p-2 transition-colors"
                        title={
                          deal.is_featured
                            ? "Remove from featured"
                            : "Mark as featured"
                        }
                        aria-label="Toggle featured status"
                      >
                        <Star
                          size={16}
                          color={deal.is_featured ? G : "rgba(255,255,255,0.28)"}
                          fill={deal.is_featured ? G : "none"}
                        />
                      </button>
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingDeal(deal);
                            setModalOpen(true);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase font-semibold text-white/80 hover:text-black hover:bg-[#F0A500] transition-colors"
                          style={{ border: "1px solid rgba(240,165,0,0.35)" }}
                        >
                          <Edit3 size={12} /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingDeal(deal)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase font-semibold text-red-300 hover:bg-red-600 hover:text-white transition-colors"
                          style={{ border: "1px solid rgba(212,24,61,0.4)" }}
                        >
                          <Trash2 size={12} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {modalOpen && (
        <DealFormModal
          deal={editingDeal}
          onClose={() => {
            setModalOpen(false);
            setEditingDeal(null);
          }}
          onSaved={(savedDeal) => {
            setDeals((prev) => {
              const exists = prev.some((d) => d.id === savedDeal.id);
              if (exists) {
                return prev.map((d) => (d.id === savedDeal.id ? savedDeal : d));
              }
              return [savedDeal, ...prev];
            });
            setModalOpen(false);
            setEditingDeal(null);
          }}
        />
      )}
      {changePasswordOpen && (
        <ChangePasswordModal onClose={() => setChangePasswordOpen(false)} />
      )}

      {deletingDeal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.82)" }}
        >
          <div
            className="w-full max-w-md p-7"
            style={{
              background: "#0d0d0d",
              border: "1px solid rgba(212,24,61,0.45)",
            }}
          >
            <h3
              className="text-white text-xl mb-2"
              style={{ fontFamily: "'Tenor Sans', serif" }}
            >
              Delete Listing?
            </h3>
            <p className="text-white/55 text-sm mb-6">
              Are you sure you want to delete{" "}
              <span className="text-white font-semibold">
                {deletingDeal.title}
              </span>
              ? This will permanently remove the deal and its uploaded photos.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                disabled={deletingBusy}
                onClick={() => setDeletingDeal(null)}
                className="px-4 py-2.5 text-[11px] tracking-[0.16em] uppercase font-semibold text-white/65 hover:text-white"
                style={{ border: "1px solid rgba(255,255,255,0.12)" }}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deletingBusy}
                onClick={confirmDelete}
                className="px-5 py-2.5 text-[11px] tracking-[0.16em] uppercase font-bold bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 inline-flex items-center gap-2"
              >
                {deletingBusy ? (
                  <>
                    <Loader2 size={13} className="animate-spin" /> Deleting...
                  </>
                ) : (
                  "Delete Permanently"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
      <Toaster position="top-right" duration={2500} />
    </div>
  );
}
