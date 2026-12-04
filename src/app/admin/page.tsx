"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import {
  LayoutDashboard,
  FileText,
  Briefcase,
  Settings,
  MessageSquare,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Search,
  Upload,
  X,
  ChevronRight,
  Globe,
  CheckCircle,
  AlertCircle,
  Clock,
  RefreshCw,
  ImageIcon,
  Tag,
  Calendar,
  User,
  Link2,
  Database,
  Menu,
  ArrowUpRight,
  Mail,
  Phone,
  Save,
  FileCheck,
  Download,
} from "lucide-react";

function getResumeLinks(raw?: string): { fileLabel: string; viewUrl: string | null; downloadUrl: string | null } {
  const value = raw || "Candidate CV attached";
  const urlMatch = value.match(/((?:https?:\/\/|\/api\/)[^\s|]+)/);
  const fileLabel = value.split("|")[0].trim();
  if (!urlMatch) {
    return { fileLabel, viewUrl: null, downloadUrl: null };
  }
  const viewUrl = urlMatch[0];
  const downloadUrl = viewUrl.startsWith("/api/")
    ? `${viewUrl}${viewUrl.includes("?") ? "&" : "?"}download=1`
    : viewUrl;
  return { fileLabel, viewUrl, downloadUrl };
}

// ─── Types ───────────────────────────────────────────────────────────────────

interface BlogPost {
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  summary: string;
  content: string;
  tags: string[];
  published?: boolean;
}

interface Project {
  slug: string;
  name: string;
  solutionCategory: string;
  tagline: string;
  client: string;
  location: string;
  duration: string;
  year: string;
  image: string;
  heroImage: string;
  tags: string[];
  summary: string;
  overview: string[];
  businessChallenges: string[];
  solutionDelivered: string[];
  capabilities: { title: string; description: string }[];
  businessValues: string[];
  technologies: { name: string; purpose: string }[];
}

interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  country?: string;
  service: string;
  message: string;
  submittedAt: string;
  status: string;
}

interface JobApplication {
  id: string;
  applyingFor: string;
  areaOfInterest?: string;
  fullName: string;
  email: string;
  phone: string;
  currentLocation: string;
  totalExperience: string;
  noticePeriod: string;
  currentCtc?: string;
  expectedCtc?: string;
  portfolioUrl?: string;
  resumeFileName?: string;
  coverNote?: string;
  submittedAt: string;
  status?: string;
}

interface CareerOpening {
  id: string;
  title: string;
  department?: string;
  tags?: string[];
  experience: string;
  location: string;
  qualification: string;
  roleObjective: string;
  roleResponsibilities: string[];
  keyResponsibilities: string[];
  whyJoinUs: string[];
  published?: boolean;
}

interface BlogCommentItem {
  id: string;
  slug: string;
  name: string;
  email: string;
  website?: string;
  message: string;
  submittedAt: string;
  status?: string;
}

interface SubscriberItem {
  id: string;
  email: string;
  name?: string;
  source?: string;
  subscribedAt: string;
  status?: string;
}

type Tab = "dashboard" | "blogs" | "projects" | "careers" | "applications" | "comments" | "subscribers" | "enquiries";

// ─── Constants ───────────────────────────────────────────────────────────────

const MCT_BLUE = "#3482b9";
const MCT_RED = "#f0624a";
const MCT_NAVY = "#0b1b3d";

const NAV_ITEMS = [
  { id: "dashboard" as Tab, label: "Dashboard", icon: LayoutDashboard },
  { id: "blogs" as Tab, label: "Blog Posts", icon: FileText },
  { id: "projects" as Tab, label: "Projects", icon: Briefcase },
  { id: "careers" as Tab, label: "Career Openings", icon: User },
  { id: "applications" as Tab, label: "Job Applications", icon: FileCheck },
  { id: "comments" as Tab, label: "Comments", icon: MessageSquare },
  { id: "subscribers" as Tab, label: "Subscribers", icon: Mail },
  { id: "enquiries" as Tab, label: "Enquiries", icon: Phone },
];

// ─── Utility ─────────────────────────────────────────────────────────────────

function slugify(str: string) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatDate(iso: string) {
  if (!iso) return "—";
  try {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

// ─── Sub-components ──────────────────────────────────────────────────────────

function Toast({ message, type, onClose }: { message: string; type: "success" | "error"; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 9999,
        background: type === "success" ? "#16a34a" : MCT_RED,
        color: "#fff",
        padding: "14px 20px",
        borderRadius: "0px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
        fontFamily: "'Source Sans 3', sans-serif",
        fontSize: "14px",
        fontWeight: 600,
        maxWidth: "360px",
        animation: "slideUp 0.3s ease",
      }}
    >
      {type === "success" ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
      {message}
      <button onClick={onClose} style={{ marginLeft: "auto", background: "none", border: "none", color: "#fff", cursor: "pointer" }}>
        <X size={16} />
      </button>
    </div>
  );
}

function Badge({ label, color }: { label: string; color?: string }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "3px 10px",
        borderRadius: "0px",
        fontSize: "11px",
        fontWeight: 700,
        background: color ? `${color}18` : "#3482b918",
        color: color || MCT_BLUE,
        border: `1px solid ${color ? `${color}30` : "#3482b930"}`,
        textTransform: "uppercase",
        letterSpacing: "0.5px",
        fontFamily: "'Montserrat', sans-serif",
      }}
    >
      {label}
    </span>
  );
}

function StatusBadge({ published }: { published?: boolean }) {
  return published ? (
    <Badge label="Published" color="#16a34a" />
  ) : (
    <Badge label="Draft" color="#d97706" />
  );
}

// ─── Confirm Dialog ──────────────────────────────────────────────────────────

function ConfirmDialog({
  message,
  onConfirm,
  onCancel,
}: {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 8000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "#fff", borderRadius: "0px", padding: "32px", width: "400px", boxShadow: "0 24px 64px rgba(0,0,0,0.15)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
          <div style={{ width: 44, height: 44, borderRadius: "0px", background: "#fef2f2", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <AlertCircle size={22} color={MCT_RED} />
          </div>
          <div>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "16px", color: "#111827" }}>Confirm Delete</div>
            <div style={{ fontFamily: "'Source Sans 3',sans-serif", fontSize: "13px", color: "#6b7280", marginTop: "2px" }}>{message}</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
          <button onClick={onCancel} style={{ padding: "8px 20px", borderRadius: "0px", border: "1px solid #e5e7eb", background: "#fff", cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 600, fontSize: "14px", color: "#374151" }}>
            Cancel
          </button>
          <button onClick={onConfirm} style={{ padding: "8px 20px", borderRadius: "0px", border: "none", background: MCT_RED, color: "#fff", cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "14px" }}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Blog Editor Modal ────────────────────────────────────────────────────────

function BlogModal({
  initial,
  onSave,
  onClose,
  onUploadImage,
}: {
  initial?: BlogPost | null;
  onSave: (b: BlogPost) => Promise<void>;
  onClose: () => void;
  onUploadImage: (file: File) => Promise<string>;
}) {
  const isEdit = !!initial?.slug;
  const [form, setForm] = useState<BlogPost>(
    initial || {
      slug: "",
      title: "",
      category: "",
      author: "MCT Tech Team",
      date: new Date().toISOString().split("T")[0],
      readTime: "5 min read",
      image: "",
      summary: "",
      content: "",
      tags: [],
      published: false,
    }
  );
  const [tagsInput, setTagsInput] = useState((initial?.tags || []).join(", "));
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const set = (key: keyof BlogPost, value: any) => setForm((f) => ({ ...f, [key]: value }));

  const handleTitleChange = (v: string) => {
    set("title", v);
    if (!isEdit) set("slug", slugify(v));
  };

  const handleImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await onUploadImage(file);
      set("image", url);
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!form.title || !form.slug) return;
    setSaving(true);
    try {
      await onSave({ ...form, tags: tagsInput.split(",").map((t) => t.trim()).filter(Boolean) });
    } finally {
      setSaving(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px 14px",
    border: "1.5px solid #e5e7eb",
    borderRadius: "0px",
    fontFamily: "'Source Sans 3',sans-serif",
    fontSize: "14px",
    color: "#111827",
    outline: "none",
    transition: "border 0.2s",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "'Montserrat',sans-serif",
    fontWeight: 600,
    fontSize: "12px",
    color: "#374151",
    marginBottom: "6px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  };

  return (
    <div className="admin-modal-overlay" style={{ position: "fixed", inset: 0, background: "rgba(11,27,61,0.65)", zIndex: 7000, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "40px 16px", overflowY: "auto" }}>
      <div className="admin-modal-card" style={{ background: "#fff", borderRadius: "0px", width: "100%", maxWidth: "720px", boxShadow: "0 32px 80px rgba(0,0,0,0.18)", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ background: MCT_NAVY, borderBottom: `3px solid ${MCT_BLUE}`, padding: "22px 26px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: 40, height: 40, borderRadius: "0px", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <FileText size={20} color="#fff" />
            </div>
            <div>
              <div style={{ color: "#fff", fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: "18px" }}>
                {isEdit ? "Edit Blog Post" : "New Blog Post"}
              </div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "12px", fontFamily: "'Source Sans 3',sans-serif" }}>
                {isEdit ? `Editing: ${initial?.title}` : "Create a new blog article"}
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "0px", padding: "8px", cursor: "pointer", color: "#fff", display: "flex" }}>
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="admin-modal-body" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "18px" }}>
          <div className="admin-modal-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={labelStyle}>Title *</label>
              <input style={inputStyle} value={form.title} onChange={(e) => handleTitleChange(e.target.value)} placeholder="Blog post title..." />
            </div>
            <div>
              <label style={labelStyle}>Slug (auto)</label>
              <input style={{ ...inputStyle, background: "#f9fafb", color: "#6b7280" }} value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="auto-generated-slug" />
            </div>
          </div>

          <div className="admin-modal-grid-3" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
            <div>
              <label style={labelStyle}>Category</label>
              <input style={inputStyle} value={form.category} onChange={(e) => set("category", e.target.value)} placeholder="e.g. Dynamics 365" />
            </div>
            <div>
              <label style={labelStyle}>Author</label>
              <input style={inputStyle} value={form.author} onChange={(e) => set("author", e.target.value)} placeholder="MCT Tech Team" />
            </div>
            <div>
              <label style={labelStyle}>Read Time</label>
              <input style={inputStyle} value={form.readTime} onChange={(e) => set("readTime", e.target.value)} placeholder="5 min read" />
            </div>
          </div>

          <div className="admin-modal-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={labelStyle}>Publish Date</label>
              <input style={inputStyle} type="date" value={form.date} onChange={(e) => set("date", e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Tags (comma separated)</label>
              <input style={inputStyle} value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} placeholder="Dynamics 365, CRM, Azure" />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Cover Image</label>
            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <input style={{ ...inputStyle, flex: 1 }} value={form.image} onChange={(e) => set("image", e.target.value)} placeholder="https://... or upload below" />
              <label style={{ flexShrink: 0, padding: "10px 16px", background: uploading ? "#e5e7eb" : `${MCT_BLUE}15`, border: `1.5px dashed ${MCT_BLUE}`, borderRadius: "0px", cursor: "pointer", color: MCT_BLUE, fontSize: "13px", fontWeight: 700, fontFamily: "'Source Sans 3',sans-serif", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: "6px" }}>
                <Upload size={14} />
                {uploading ? "Uploading..." : "Upload"}
                <input type="file" accept="image/*" style={{ display: "none" }} onChange={handleImageFile} disabled={uploading} />
              </label>
            </div>
            {form.image && (
              <div style={{ marginTop: "8px", borderRadius: "0px", overflow: "hidden", height: "120px", border: "1px solid #e5e7eb" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={form.image} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            )}
          </div>

          <div>
            <label style={labelStyle}>Summary / Meta Description</label>
            <textarea style={{ ...inputStyle, height: "80px", resize: "vertical" }} value={form.summary} onChange={(e) => set("summary", e.target.value)} placeholder="Short summary for SEO and blog cards..." />
          </div>

          <div>
            <label style={labelStyle}>Content (Markdown)</label>
            <textarea style={{ ...inputStyle, height: "200px", resize: "vertical", fontFamily: "monospace", fontSize: "13px" }} value={form.content} onChange={(e) => set("content", e.target.value)} placeholder="### Heading&#10;&#10;Write your blog content in Markdown format..." />
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", background: "#f0f9f0", borderRadius: "0px", border: "1px solid #bbf7d0" }}>
            <input type="checkbox" id="published" checked={!!form.published} onChange={(e) => set("published", e.target.checked)} style={{ width: "18px", height: "18px", accentColor: "#16a34a", cursor: "pointer" }} />
            <label htmlFor="published" style={{ fontFamily: "'Source Sans 3',sans-serif", fontSize: "14px", fontWeight: 600, color: "#166534", cursor: "pointer" }}>
              Published — visible on the website
            </label>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: "16px 28px", borderTop: "1px solid #f0f0f0", display: "flex", justifyContent: "flex-end", gap: "12px", background: "#fafafa" }}>
          <button onClick={onClose} style={{ padding: "10px 24px", borderRadius: "0px", border: "1.5px solid #e5e7eb", background: "#fff", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", color: "#374151" }}>
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving || !form.title || !form.slug} style={{ padding: "10px 28px", borderRadius: "0px", border: "none", background: saving ? "#93c5fd" : MCT_BLUE, color: "#fff", cursor: saving ? "not-allowed" : "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", display: "flex", alignItems: "center", gap: "8px" }}>
            <Save size={15} />
            {saving ? "Saving..." : isEdit ? "Update Post" : "Publish Post"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Project Editor Modal ─────────────────────────────────────────────────────

function ProjectModal({
  initial,
  onSave,
  onClose,
  onUploadImage,
}: {
  initial?: Project | null;
  onSave: (p: Project) => Promise<void>;
  onClose: () => void;
  onUploadImage: (file: File) => Promise<string>;
}) {
  const isEdit = !!initial?.slug;
  const defaultProject: Project = {
    slug: "",
    name: "",
    solutionCategory: "",
    tagline: "",
    client: "",
    location: "",
    duration: "",
    year: new Date().getFullYear().toString(),
    image: "",
    heroImage: "",
    tags: [],
    summary: "",
    overview: [""],
    businessChallenges: [""],
    solutionDelivered: [""],
    capabilities: [],
    businessValues: [""],
    technologies: [],
  };
  const [form, setForm] = useState<Project>(initial || defaultProject);
  const [tagsInput, setTagsInput] = useState((initial?.tags || []).join(", "));
  const [overviewInput, setOverviewInput] = useState((initial?.overview || [""]).join("\n\n"));
  const [challengesInput, setChallengesInput] = useState((initial?.businessChallenges || [""]).join("\n"));
  const [solutionInput, setSolutionInput] = useState((initial?.solutionDelivered || [""]).join("\n"));
  const [valuesInput, setValuesInput] = useState((initial?.businessValues || [""]).join("\n"));
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<"image" | "hero" | null>(null);

  const set = (key: keyof Project, value: any) => setForm((f) => ({ ...f, [key]: value }));

  const handleNameChange = (v: string) => {
    set("name", v);
    if (!isEdit) set("slug", slugify(v));
  };

  const handleImageFile = async (key: "image" | "heroImage", e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(key === "image" ? "image" : "hero");
    try {
      const url = await onUploadImage(file);
      set(key, url);
    } finally {
      setUploading(null);
    }
  };

  const handleSave = async () => {
    if (!form.name || !form.slug) return;
    setSaving(true);
    try {
      await onSave({
        ...form,
        tags: tagsInput.split(",").map((t) => t.trim()).filter(Boolean),
        overview: overviewInput.split("\n\n").map((s) => s.trim()).filter(Boolean),
        businessChallenges: challengesInput.split("\n").map((s) => s.trim()).filter(Boolean),
        solutionDelivered: solutionInput.split("\n").map((s) => s.trim()).filter(Boolean),
        businessValues: valuesInput.split("\n").map((s) => s.trim()).filter(Boolean),
      });
    } finally {
      setSaving(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px 14px",
    border: "1.5px solid #e5e7eb",
    borderRadius: "0px",
    fontFamily: "'Source Sans 3',sans-serif",
    fontSize: "14px",
    color: "#111827",
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "'Montserrat',sans-serif",
    fontWeight: 600,
    fontSize: "11px",
    color: "#374151",
    marginBottom: "6px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  };

  const sectionStyle: React.CSSProperties = {
    background: "#f9fafb",
    borderRadius: "0px",
    padding: "18px",
    border: "1px solid #f0f0f0",
  };

  return (
    <div className="admin-modal-overlay" style={{ position: "fixed", inset: 0, background: "rgba(11,27,61,0.65)", zIndex: 7000, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "40px 16px", overflowY: "auto" }}>
      <div className="admin-modal-card" style={{ background: "#fff", borderRadius: "0px", width: "100%", maxWidth: "820px", boxShadow: "0 32px 80px rgba(0,0,0,0.18)", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ background: MCT_NAVY, borderBottom: `3px solid ${MCT_BLUE}`, padding: "22px 26px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: 40, height: 40, borderRadius: "0px", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Briefcase size={20} color="#fff" />
            </div>
            <div>
              <div style={{ color: "#fff", fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: "18px" }}>
                {isEdit ? "Edit Project" : "New Project"}
              </div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "12px", fontFamily: "'Source Sans 3',sans-serif" }}>
                {isEdit ? `Editing: ${initial?.name}` : "Add a new project case study"}
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "0px", padding: "8px", cursor: "pointer", color: "#fff", display: "flex" }}>
            <X size={18} />
          </button>
        </div>

        <div className="admin-modal-body" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "20px", maxHeight: "70vh", overflowY: "auto" }}>
          {/* Basic Info */}
          <div style={sectionStyle}>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", color: MCT_BLUE, marginBottom: "14px", textTransform: "uppercase", letterSpacing: "1px" }}>
              Basic Information
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div className="admin-modal-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <div>
                  <label style={labelStyle}>Project Name *</label>
                  <input style={inputStyle} value={form.name} onChange={(e) => handleNameChange(e.target.value)} placeholder="UAE E-Invoicing Integration..." />
                </div>
                <div>
                  <label style={labelStyle}>Slug (auto)</label>
                  <input style={{ ...inputStyle, background: "#f9fafb", color: "#6b7280" }} value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="auto-generated" />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Solution Category</label>
                <input style={inputStyle} value={form.solutionCategory} onChange={(e) => set("solutionCategory", e.target.value)} placeholder="Microsoft Dynamics 365 Business Central" />
              </div>
              <div>
                <label style={labelStyle}>Tagline</label>
                <input style={inputStyle} value={form.tagline} onChange={(e) => set("tagline", e.target.value)} placeholder="Short compelling tagline..." />
              </div>
              <div className="admin-modal-grid-4" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={labelStyle}>Client</label>
                  <input style={inputStyle} value={form.client} onChange={(e) => set("client", e.target.value)} placeholder="Client name" />
                </div>
                <div>
                  <label style={labelStyle}>Location</label>
                  <input style={inputStyle} value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="UAE" />
                </div>
                <div>
                  <label style={labelStyle}>Duration</label>
                  <input style={inputStyle} value={form.duration} onChange={(e) => set("duration", e.target.value)} placeholder="6 Months" />
                </div>
                <div>
                  <label style={labelStyle}>Year</label>
                  <input style={inputStyle} value={form.year} onChange={(e) => set("year", e.target.value)} placeholder="2025" />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Tags (comma separated)</label>
                <input style={inputStyle} value={tagsInput} onChange={(e) => setTagsInput(e.target.value)} placeholder="Dynamics 365, ERP, UAE, Compliance" />
              </div>
              <div>
                <label style={labelStyle}>Summary</label>
                <textarea style={{ ...inputStyle, height: "80px", resize: "vertical" }} value={form.summary} onChange={(e) => set("summary", e.target.value)} placeholder="Short project summary..." />
              </div>
            </div>
          </div>

          {/* Images */}
          <div style={sectionStyle}>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", color: MCT_BLUE, marginBottom: "14px", textTransform: "uppercase", letterSpacing: "1px" }}>
              Images
            </div>
            <div className="admin-modal-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {(["image", "heroImage"] as const).map((key) => (
                <div key={key}>
                  <label style={labelStyle}>{key === "image" ? "Card Image" : "Hero/Banner Image"}</label>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <input style={{ ...inputStyle, flex: 1 }} value={form[key] as string} onChange={(e) => set(key, e.target.value)} placeholder="https://..." />
                    <label style={{ padding: "10px 12px", background: `${MCT_BLUE}15`, border: `1.5px dashed ${MCT_BLUE}`, borderRadius: "0px", cursor: "pointer", color: MCT_BLUE, display: "flex", alignItems: "center" }}>
                      <Upload size={14} />
                      <input type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => handleImageFile(key, e)} disabled={!!uploading} />
                    </label>
                  </div>
                  {(form[key] as string) && (
                    <div style={{ marginTop: "6px", borderRadius: "0px", overflow: "hidden", height: "80px", border: "1px solid #e5e7eb" }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={form[key] as string} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Content Sections */}
          <div style={sectionStyle}>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", color: MCT_BLUE, marginBottom: "14px", textTransform: "uppercase", letterSpacing: "1px" }}>
              Project Content
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={labelStyle}>Overview Paragraphs (separate with blank line)</label>
                <textarea style={{ ...inputStyle, height: "100px", resize: "vertical" }} value={overviewInput} onChange={(e) => setOverviewInput(e.target.value)} placeholder="First paragraph...&#10;&#10;Second paragraph..." />
              </div>
              <div>
                <label style={labelStyle}>Business Challenges (one per line)</label>
                <textarea style={{ ...inputStyle, height: "80px", resize: "vertical" }} value={challengesInput} onChange={(e) => setChallengesInput(e.target.value)} placeholder="Challenge 1&#10;Challenge 2&#10;Challenge 3" />
              </div>
              <div>
                <label style={labelStyle}>Solution Delivered (one per line)</label>
                <textarea style={{ ...inputStyle, height: "80px", resize: "vertical" }} value={solutionInput} onChange={(e) => setSolutionInput(e.target.value)} placeholder="Solution point 1&#10;Solution point 2" />
              </div>
              <div>
                <label style={labelStyle}>Business Values (one per line)</label>
                <textarea style={{ ...inputStyle, height: "80px", resize: "vertical" }} value={valuesInput} onChange={(e) => setValuesInput(e.target.value)} placeholder="Business value 1&#10;Business value 2" />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: "16px 28px", borderTop: "1px solid #f0f0f0", display: "flex", justifyContent: "flex-end", gap: "12px", background: "#fafafa" }}>
          <button onClick={onClose} style={{ padding: "10px 24px", borderRadius: "0px", border: "1.5px solid #e5e7eb", background: "#fff", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", color: "#374151" }}>
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving || !form.name || !form.slug} style={{ padding: "10px 28px", borderRadius: "0px", border: "none", background: saving ? "#93c5fd" : MCT_BLUE, color: "#fff", cursor: saving ? "not-allowed" : "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", display: "flex", alignItems: "center", gap: "8px" }}>
            <Save size={15} />
            {saving ? "Saving..." : isEdit ? "Update Project" : "Add Project"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Career Modal ────────────────────────────────────────────────────────────

function CareerModal({
  initial,
  onSave,
  onClose,
}: {
  initial?: CareerOpening | null;
  onSave: (c: CareerOpening) => Promise<void>;
  onClose: () => void;
}) {
  const isEdit = !!initial?.id;
  const [form, setForm] = useState<CareerOpening>(
    initial || {
      id: "",
      title: "",
      experience: "3+ Years",
      location: "Ahmedabad",
      qualification: "Masters/Bachelors",
      roleObjective: "",
      roleResponsibilities: [],
      keyResponsibilities: [],
      whyJoinUs: [
        "5 day working",
        "Creative Work Environment",
        "Future Forward Technologies",
        "Fast track Career Growth",
        "Interaction with Global Clientele",
        "Fun thrilled activities & great work life balance",
        "Rewards & Recognition to Performer."
      ],
      published: true,
    }
  );

  const [saving, setSaving] = useState(false);
  const [roleRespInput, setRoleRespInput] = useState((form.roleResponsibilities || []).join("\n"));
  const [keyRespInput, setKeyRespInput] = useState((form.keyResponsibilities || []).join("\n"));
  const [whyJoinInput, setWhyJoinInput] = useState((form.whyJoinUs || []).join("\n"));

  const set = (key: keyof CareerOpening, val: any) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleTitleChange = (val: string) => {
    set("title", val);
    if (!isEdit) {
      set("id", slugify(val));
    }
  };

  const handleSubmit = async () => {
    if (!form.title || !form.id) {
      alert("Please provide at least a Job Title and ID");
      return;
    }
    setSaving(true);
    try {
      await onSave({
        ...form,
        roleResponsibilities: roleRespInput.split("\n").map((s) => s.trim()).filter(Boolean),
        keyResponsibilities: keyRespInput.split("\n").map((s) => s.trim()).filter(Boolean),
        whyJoinUs: whyJoinInput.split("\n").map((s) => s.trim()).filter(Boolean),
      });
    } finally {
      setSaving(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px 14px",
    border: "1.5px solid #e5e7eb",
    borderRadius: "0px",
    fontFamily: "'Source Sans 3',sans-serif",
    fontSize: "14px",
    color: "#111827",
    outline: "none",
    boxSizing: "border-box",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "'Montserrat',sans-serif",
    fontWeight: 600,
    fontSize: "11px",
    color: "#374151",
    marginBottom: "6px",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  };

  const sectionStyle: React.CSSProperties = {
    background: "#f9fafb",
    borderRadius: "0px",
    padding: "18px",
    border: "1px solid #f0f0f0",
  };

  return (
    <div className="admin-modal-overlay" style={{ position: "fixed", inset: 0, background: "rgba(11,27,61,0.65)", zIndex: 7000, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "40px 16px", overflowY: "auto" }}>
      <div className="admin-modal-card" style={{ background: "#fff", borderRadius: "0px", width: "100%", maxWidth: "800px", boxShadow: "0 32px 80px rgba(0,0,0,0.18)", overflow: "hidden" }}>
        {/* Header */}
        <div style={{ background: MCT_NAVY, borderBottom: `3px solid ${MCT_BLUE}`, padding: "22px 26px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: 40, height: 40, borderRadius: "0px", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <User size={20} color="#fff" />
            </div>
            <div>
              <div style={{ color: "#fff", fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: "18px" }}>
                {isEdit ? "Edit Career Opening" : "New Career Opening"}
              </div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "12px", fontFamily: "'Source Sans 3',sans-serif" }}>
                {isEdit ? `Editing: ${initial?.title}` : "Create an active position for the Careers page"}
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "0px", padding: "8px", cursor: "pointer", color: "#fff", display: "flex" }}>
            <X size={18} />
          </button>
        </div>

        <div className="admin-modal-body" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "20px", maxHeight: "70vh", overflowY: "auto" }}>
          {/* Basic Job Details */}
          <div style={sectionStyle}>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", color: MCT_BLUE, marginBottom: "14px", textTransform: "uppercase", letterSpacing: "1px" }}>
              Job Information
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div className="admin-modal-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <div>
                  <label style={labelStyle}>Job Title *</label>
                  <input style={inputStyle} value={form.title} onChange={(e) => handleTitleChange(e.target.value)} placeholder="Dynamics 365 CRM / CE Developer" />
                </div>
                <div>
                  <label style={labelStyle}>Unique ID / Slug</label>
                  <input style={{ ...inputStyle, background: "#f9fafb", color: "#6b7280" }} value={form.id} onChange={(e) => set("id", e.target.value)} placeholder="auto-generated-slug" />
                </div>
              </div>

              <div className="admin-modal-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <div>
                  <label style={labelStyle}>Department</label>
                  <input style={inputStyle} value={form.department || ""} onChange={(e) => set("department", e.target.value)} placeholder="e.g. Product Innovation, Consulting, Engineering" />
                </div>
                <div>
                  <label style={labelStyle}>Badges / Tags (comma separated)</label>
                  <input style={inputStyle} value={(form.tags || []).join(", ")} onChange={(e) => set("tags", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))} placeholder="Next.js, Remote, 2-4 yrs exp" />
                </div>
              </div>

              <div className="admin-modal-grid-3" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" }}>
                <div>
                  <label style={labelStyle}>Experience *</label>
                  <input style={inputStyle} value={form.experience} onChange={(e) => set("experience", e.target.value)} placeholder="3+ Years" />
                </div>
                <div>
                  <label style={labelStyle}>Location *</label>
                  <input style={inputStyle} value={form.location} onChange={(e) => set("location", e.target.value)} placeholder="Ahmedabad" />
                </div>
                <div>
                  <label style={labelStyle}>Qualification</label>
                  <input style={inputStyle} value={form.qualification} onChange={(e) => set("qualification", e.target.value)} placeholder="Masters/Bachelors" />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Role Objective</label>
                <textarea style={{ ...inputStyle, height: "80px", resize: "vertical" }} value={form.roleObjective} onChange={(e) => set("roleObjective", e.target.value)} placeholder="Summary of the role objective..." />
              </div>
            </div>
          </div>

          {/* Responsibilities */}
          <div style={sectionStyle}>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", color: MCT_BLUE, marginBottom: "14px", textTransform: "uppercase", letterSpacing: "1px" }}>
              Responsibilities & Qualifications
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <label style={labelStyle}>Role &amp; Responsibilities (one bullet per line)</label>
                <textarea style={{ ...inputStyle, height: "120px", resize: "vertical" }} value={roleRespInput} onChange={(e) => setRoleRespInput(e.target.value)} placeholder="Dynamics 365 Specialist: 3+ years experience...&#10;Custom Development: C# .NET plugins..." />
              </div>

              <div>
                <label style={labelStyle}>Key Responsibilities (one bullet per line)</label>
                <textarea style={{ ...inputStyle, height: "90px", resize: "vertical" }} value={keyRespInput} onChange={(e) => setKeyRespInput(e.target.value)} placeholder="Own the Project: Lead Dynamics 365 projects...&#10;Solve Real Problems: Design technical solutions..." />
              </div>

              <div>
                <label style={labelStyle}>Why Join Us Perks (one per line)</label>
                <textarea style={{ ...inputStyle, height: "90px", resize: "vertical" }} value={whyJoinInput} onChange={(e) => setWhyJoinInput(e.target.value)} placeholder="5 day working&#10;Creative Work Environment" />
              </div>
            </div>
          </div>

          {/* Published Toggle */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "0px" }}>
            <input type="checkbox" id="career-published" checked={form.published !== false} onChange={(e) => set("published", e.target.checked)} style={{ width: 16, height: 16, cursor: "pointer" }} />
            <label htmlFor="career-published" style={{ fontFamily: "'Source Sans 3',sans-serif", fontWeight: 600, fontSize: "14px", color: "#166534", cursor: "pointer" }}>
              Active on Career Page (checked = visible to candidates, unchecked = hidden)
            </label>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: "18px 28px", borderTop: "1px solid #f0f0f0", background: "#fafafa", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button onClick={onClose} style={{ padding: "10px 22px", borderRadius: "0px", border: "1px solid #e5e7eb", background: "#fff", cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 600, fontSize: "14px" }}>
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={saving} style={{ padding: "10px 24px", borderRadius: "0px", border: "none", background: MCT_BLUE, color: "#fff", cursor: saving ? "not-allowed" : "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
            <Save size={15} />
            {saving ? "Saving..." : isEdit ? "Update Opening" : "Add Opening"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

function Dashboard({
  blogs,
  projects,
  careers,
  applications,
  comments,
  subscribers,
  enquiries,
  googleConfigured,
  spreadsheetId,
}: {
  blogs: BlogPost[];
  projects: Project[];
  careers?: CareerOpening[];
  applications?: JobApplication[];
  comments?: BlogCommentItem[];
  subscribers?: SubscriberItem[];
  enquiries: Enquiry[];
  googleConfigured: boolean;
  spreadsheetId?: string | null;
}) {
  const stats = [
    { label: "Blog Posts", shortLabel: "Blogs", value: blogs.length, icon: FileText, color: MCT_BLUE, bg: "#eff6ff" },
    { label: "Projects", shortLabel: "Projects", value: projects.length, icon: Briefcase, color: MCT_NAVY, bg: "#f1f5f9" },
    { label: "Open Positions", shortLabel: "Careers", value: (careers || []).length, icon: User, color: "#0d9488", bg: "#f0fdfa" },
    { label: "Job Applications", shortLabel: "Apps", value: (applications || []).length, icon: FileCheck, color: MCT_BLUE, bg: "#eff6ff" },
    { label: "Blog Comments", shortLabel: "Comments", value: (comments || []).length, icon: MessageSquare, color: MCT_NAVY, bg: "#f1f5f9" },
    { label: "Subscribers", shortLabel: "Subs", value: (subscribers || []).length, icon: Mail, color: "#16a34a", bg: "#f0fdf4" },
    { label: "Enquiries", shortLabel: "Enquiries", value: enquiries.length, icon: Phone, color: MCT_RED, bg: "#fef2f2" },
  ];

  const appList = applications || [];
  const newEnquiries = enquiries.filter((e) => e.status === "New").length;
  const newApplications = appList.filter((a) => !a.status || a.status === "New").length;
  const maxStat = Math.max(...stats.map((s) => s.value), 1);

  const enquiryStatuses = [
    { label: "New", count: enquiries.filter((e) => e.status === "New").length, color: MCT_RED },
    { label: "In Progress", count: enquiries.filter((e) => e.status === "In Progress").length, color: MCT_BLUE },
    { label: "Replied", count: enquiries.filter((e) => e.status === "Replied").length, color: "#16a34a" },
    { label: "Closed", count: enquiries.filter((e) => e.status === "Closed").length, color: "#64748b" },
  ];

  const appStatuses = [
    { label: "New", count: appList.filter((a) => !a.status || a.status === "New").length, color: MCT_BLUE },
    { label: "Reviewing", count: appList.filter((a) => a.status === "Reviewing").length, color: MCT_NAVY },
    { label: "Shortlisted", count: appList.filter((a) => a.status === "Shortlisted").length, color: "#0d9488" },
    { label: "Interview Scheduled", count: appList.filter((a) => a.status === "Interview Scheduled").length, color: "#d97706" },
    { label: "Hired", count: appList.filter((a) => a.status === "Hired").length, color: "#16a34a" },
    { label: "Rejected", count: appList.filter((a) => a.status === "Rejected").length, color: MCT_RED },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Executive Summary Banner */}
      <div
        style={{
          background: MCT_NAVY,
          color: "#fff",
          borderRadius: "0px",
          padding: "20px 24px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          borderLeft: `4px solid ${MCT_BLUE}`,
        }}
      >
        <div>
          <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#93c5fd" }}>
            MCT Admin Portal
          </div>
          <h2 style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "18px", fontWeight: 700, margin: "4px 0 2px", color: "#fff" }}>
            Executive Analytics Overview
          </h2>
          <p style={{ fontFamily: "'Source Sans 3',sans-serif", fontSize: "13px", color: "#cbd5e1", margin: 0 }}>
            Real-time snapshot of website content, recruitment pipeline, and client enquiries.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
          <div style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)", padding: "8px 14px", borderRadius: "0px" }}>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "16px", fontWeight: 800, color: "#fbbf24", lineHeight: 1 }}>{newEnquiries}</div>
            <div style={{ fontFamily: "'Source Sans 3',sans-serif", fontSize: "11px", color: "#cbd5e1", marginTop: "2px" }}>New Enquiries</div>
          </div>
          <div style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)", padding: "8px 14px", borderRadius: "0px" }}>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "16px", fontWeight: 800, color: "#38bdf8", lineHeight: 1 }}>{newApplications}</div>
            <div style={{ fontFamily: "'Source Sans 3',sans-serif", fontSize: "11px", color: "#cbd5e1", marginTop: "2px" }}>New Applications</div>
          </div>
          <div style={{ background: googleConfigured ? "rgba(22,163,74,0.18)" : "rgba(240,98,74,0.18)", border: `1px solid ${googleConfigured ? "rgba(34,197,94,0.4)" : "rgba(240,98,74,0.4)"}`, padding: "8px 14px", borderRadius: "0px" }}>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "12px", fontWeight: 700, color: googleConfigured ? "#4ade80" : "#fca5a5", lineHeight: 1.2 }}>
              {googleConfigured ? "Sheets Connected" : "Sheets Offline"}
            </div>
            <div style={{ fontFamily: "'Source Sans 3',sans-serif", fontSize: "11px", color: "#cbd5e1", marginTop: "2px" }}>2-Way Sync</div>
          </div>
        </div>
      </div>

      {/* Executive KPI Cards */}
      <div className="admin-stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
        {stats.map((s) => (
          <div
            key={s.label}
            style={{
              background: "#fff",
              borderRadius: "0px",
              padding: "18px 20px",
              border: "1px solid #e5e7eb",
              borderTop: `3px solid ${s.color}`,
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div style={{ width: 46, height: 46, borderRadius: "0px", background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <s.icon size={21} color={s.color} />
            </div>
            <div>
              <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: "26px", color: MCT_NAVY, lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontFamily: "'Source Sans 3',sans-serif", fontSize: "13px", color: "#6b7280", marginTop: "4px", fontWeight: 600 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Analytics Row: Activity Bar Chart & Pipeline Breakdown */}
      <div className="admin-two-col-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px" }}>
        {/* Content & Lead Distribution Bar Chart */}
        <div style={{ background: "#fff", borderRadius: "0px", padding: "24px", border: "1px solid #e5e7eb", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "18px" }}>
            <div>
              <h3 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "15px", color: MCT_NAVY, margin: 0 }}>
                Platform Activity Overview
              </h3>
              <p style={{ fontFamily: "'Source Sans 3',sans-serif", fontSize: "12.5px", color: "#6b7280", margin: "2px 0 0" }}>
                Total records across content, careers, and leads
              </p>
            </div>
            <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "11px", fontWeight: 700, color: MCT_BLUE, background: "#eff6ff", padding: "4px 10px", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              Live Data
            </span>
          </div>

          <div style={{ position: "relative", height: "200px", marginTop: "auto", paddingTop: "16px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            {/* Subtle horizontal gridlines */}
            <div style={{ position: "absolute", inset: "16px 0 0 0", display: "flex", flexDirection: "column", justifyContent: "space-between", pointerEvents: "none" }}>
              {[maxStat, Math.ceil(maxStat / 2), 0].map((tick, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ width: "22px", fontFamily: "'Source Sans 3',sans-serif", fontSize: "10.5px", color: "#9ca3af", textAlign: "right" }}>{tick}</span>
                  <div style={{ flex: 1, borderBottom: idx === 2 ? "1px solid #d1d5db" : "1px dashed #e5e7eb" }} />
                </div>
              ))}
            </div>

            <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "10px", height: "100%", paddingLeft: "30px" }}>
              {stats.map((s) => {
                const pct = Math.max(Math.round((s.value / maxStat) * 100), s.value > 0 ? 12 : 4);
                return (
                  <div key={s.label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", height: "100%", justifyContent: "flex-end", gap: "6px" }}>
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "12px", fontWeight: 700, color: MCT_NAVY }}>{s.value}</span>
                    <div
                      title={`${s.label}: ${s.value}`}
                      style={{
                        width: "100%",
                        maxWidth: "36px",
                        height: `${pct}%`,
                        background: s.color,
                        borderRadius: "0px",
                        transition: "height 0.3s ease",
                        opacity: s.value === 0 ? 0.25 : 0.92,
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", paddingTop: "8px", paddingLeft: "30px" }}>
            {stats.map((s) => (
              <div key={s.label} style={{ flex: 1, textAlign: "center", fontFamily: "'Source Sans 3',sans-serif", fontSize: "11px", color: "#475569", fontWeight: 600, lineHeight: 1.2 }}>
                {s.shortLabel}
              </div>
            ))}
          </div>
        </div>

        {/* Pipeline Status Breakdown */}
        <div style={{ background: "#fff", borderRadius: "0px", padding: "24px", border: "1px solid #e5e7eb", boxShadow: "0 2px 8px rgba(0,0,0,0.04)", display: "flex", flexDirection: "column", gap: "18px" }}>
          <div>
            <h3 style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "15px", color: MCT_NAVY, margin: 0 }}>
              Pipeline Status Breakdown
            </h3>
            <p style={{ fontFamily: "'Source Sans 3',sans-serif", fontSize: "12.5px", color: "#6b7280", margin: "2px 0 0" }}>
              Enquiries &amp; Job Applications by current stage
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "11px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Enquiries ({enquiries.length})
            </div>
            {enquiryStatuses.map((st) => {
              const pct = enquiries.length > 0 ? Math.round((st.count / enquiries.length) * 100) : 0;
              return (
                <div key={st.label} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "84px", fontFamily: "'Source Sans 3',sans-serif", fontSize: "12.5px", color: "#374151", fontWeight: 600 }}>{st.label}</span>
                  <div style={{ flex: 1, height: "8px", background: "#f3f4f6", borderRadius: "0px", overflow: "hidden" }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: st.color }} />
                  </div>
                  <span style={{ width: "28px", textAlign: "right", fontFamily: "'Montserrat',sans-serif", fontSize: "12px", fontWeight: 700, color: MCT_NAVY }}>{st.count}</span>
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", paddingTop: "6px", borderTop: "1px solid #f0f0f0" }}>
            <div style={{ fontFamily: "'Montserrat',sans-serif", fontSize: "11px", fontWeight: 700, color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Job Applications ({appList.length})
            </div>
            {appStatuses.map((st) => {
              const pct = appList.length > 0 ? Math.round((st.count / appList.length) * 100) : 0;
              return (
                <div key={st.label} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "120px", fontFamily: "'Source Sans 3',sans-serif", fontSize: "12.5px", color: "#374151", fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{st.label}</span>
                  <div style={{ flex: 1, height: "8px", background: "#f3f4f6", borderRadius: "0px", overflow: "hidden" }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: st.color }} />
                  </div>
                  <span style={{ width: "28px", textAlign: "right", fontFamily: "'Montserrat',sans-serif", fontSize: "12px", fontWeight: 700, color: MCT_NAVY }}>{st.count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Google Sheets Status */}
      <div className="admin-two-col-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginTop: "4px" }}>
        <div style={{ background: "#fff", borderRadius: "0px", padding: "22px", border: "1px solid #f0f0f0", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
            <Database size={18} color={MCT_BLUE} />
            <span style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "14px", color: "#111827" }}>Google Sheets Status</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 16px", borderRadius: "0px", background: googleConfigured ? "#f0fdf4" : "#fef2f2", marginBottom: "12px" }}>
            {googleConfigured ? <CheckCircle size={18} color="#16a34a" /> : <AlertCircle size={18} color={MCT_RED} />}
            <span style={{ fontFamily: "'Source Sans 3',sans-serif", fontWeight: 600, fontSize: "13px", color: googleConfigured ? "#166534" : "#991b1b" }}>
              {googleConfigured ? "Connected & Active" : "Not Configured — Set up .env.local"}
            </span>
          </div>
          {googleConfigured && spreadsheetId && (
            <div style={{ fontSize: "12px", color: "#6b7280", fontFamily: "'Source Sans 3',sans-serif", marginBottom: "8px" }}>
              Sheet ID: <span style={{ fontFamily: "monospace", color: "#374151" }}>{spreadsheetId}</span>
            </div>
          )}
          <div style={{ fontSize: "12px", color: "#166534", background: "#f0fdf4", padding: "8px 12px", borderRadius: "0px", border: "1px solid #bbf7d0", fontFamily: "'Source Sans 3',sans-serif", display: "flex", alignItems: "center", gap: "6px" }}>
            <span style={{ width: 6, height: 6, borderRadius: "0px", background: "#16a34a", display: "inline-block" }}></span>
            Live 2-Way Sync Active: Changes made in Google Sheets or Admin reflect directly on the website.
          </div>
        </div>

        <div style={{ background: "#fff", borderRadius: "0px", padding: "22px", border: "1px solid #f0f0f0", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
            <MessageSquare size={18} color="#d97706" />
            <span style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "14px", color: "#111827" }}>Recent Enquiries</span>
            {newEnquiries > 0 && <Badge label={`${newEnquiries} new`} color="#d97706" />}
          </div>
          {enquiries.length === 0 ? (
            <div style={{ textAlign: "center", color: "#9ca3af", fontFamily: "'Source Sans 3',sans-serif", fontSize: "13px", padding: "20px 0" }}>
              No enquiries yet
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {enquiries.slice(0, 4).map((e) => {
                const st = e.status || "New";
                const badgeColor =
                  st === "Replied"
                    ? "#16a34a"
                    : st === "In Progress"
                    ? "#2563eb"
                    : st === "Closed"
                    ? "#64748b"
                    : "#d97706";
                return (
                  <div key={e.id} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 0", borderBottom: "1px solid #f9fafb" }}>
                    <div style={{ width: 32, height: 32, borderRadius: "0px", background: "#fffbeb", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <User size={14} color="#d97706" />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: "'Source Sans 3',sans-serif", fontWeight: 600, fontSize: "13px", color: "#111827", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {e.name}{e.service ? ` — ${e.service}` : ""}
                      </div>
                      <div style={{ fontFamily: "'Source Sans 3',sans-serif", fontSize: "11px", color: "#9ca3af" }}>{formatDate(e.submittedAt)}</div>
                    </div>
                    <Badge label={st} color={badgeColor} />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Main Admin Page ──────────────────────────────────────────────────────────

export default function AdminPage() {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  // Google status
  const [googleConfigured, setGoogleConfigured] = useState(false);
  const [spreadsheetId, setSpreadsheetId] = useState<string | null>(null);

  // Navigation
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Data
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [careers, setCareers] = useState<CareerOpening[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [comments, setComments] = useState<BlogCommentItem[]>([]);
  const [subscribers, setSubscribers] = useState<SubscriberItem[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(false);

  // Seeding
  const [seeding, setSeeding] = useState(false);
  const [seedMsg, setSeedMsg] = useState<string | null>(null);

  // Modals
  const [blogModal, setBlogModal] = useState<"new" | BlogPost | null>(null);
  const [projectModal, setProjectModal] = useState<"new" | Project | null>(null);
  const [careerModal, setCareerModal] = useState<"new" | CareerOpening | null>(null);
  const [applicationModal, setApplicationModal] = useState<JobApplication | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ entity: string; key: string; label: string } | null>(null);

  // Toast
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = useCallback((message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
  }, []);

  // ── Auth ──────────────────────────────────────────────────────────────────

  const checkStatus = async () => {
    try {
      const res = await fetch("/api/admin/status");
      const data = await res.json();
      setIsAuthenticated(data.authenticated);
      setGoogleConfigured(data.googleConfigured);
      setSpreadsheetId(data.spreadsheetId || null);
    } catch {
      setIsAuthenticated(false);
    }
  };

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.title = "Admin Portal | MCT IT Solutions";
    }
    checkStatus();

    // Responsive initial sidebar state
    if (typeof window !== "undefined") {
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      }
      const handleResize = () => {
        if (window.innerWidth < 1024) {
          setSidebarOpen(false);
        }
      };
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: usernameInput, password: passwordInput }),
      });
      const data = await res.json();
      if (res.ok) {
        await checkStatus();
        loadData();
      } else {
        setLoginError(data.error || "Invalid credentials");
      }
    } catch {
      setLoginError("Connection error. Please try again.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setIsAuthenticated(false);
    setBlogs([]);
    setProjects([]);
    setCareers([]);
    setApplications([]);
    setComments([]);
    setSubscribers([]);
    setEnquiries([]);
  };

  // ── Data Loading ──────────────────────────────────────────────────────────

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/overview", { cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        showToast(data.error || "Could not refresh Google Sheets data. Please retry in a few seconds.", "error");
        return;
      }
      setBlogs(data.blogs || []);
      setProjects(data.projects || []);
      setCareers(data.careers || []);
      setApplications(data.applications || []);
      setComments(data.comments || []);
      setSubscribers(data.subscribers || []);
      setEnquiries(data.enquiries || []);
    } catch (err) {
      console.error("Load error:", err);
      showToast("Connection error while refreshing data.", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) loadData();
  }, [isAuthenticated, loadData]);

  // ── Seed ──────────────────────────────────────────────────────────────────

  const handleSeed = async () => {
    setSeeding(true);
    setSeedMsg(null);
    try {
      const res = await fetch("/api/admin/seed", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setSeedMsg(data.message);
        showToast("Data seeded successfully!", "success");
        await loadData();
      } else {
        setSeedMsg(`Error: ${data.error}`);
        showToast(data.error || "Seeding failed", "error");
      }
    } finally {
      setSeeding(false);
    }
  };

  // ── Image Upload ──────────────────────────────────────────────────────────

  const handleUploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Upload failed");
    return data.url;
  };

  // ── Blog CRUD ─────────────────────────────────────────────────────────────

  const saveBlog = async (blog: BlogPost) => {
    const res = await fetch("/api/admin/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blog),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to save blog");
    showToast(`Blog ${data.action || "saved"} successfully!`);
    setBlogModal(null);
    await loadData();
  };

  const deleteBlog = async (slug: string) => {
    const res = await fetch(`/api/admin/blogs?slug=${encodeURIComponent(slug)}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Delete failed", "error");
      return;
    }
    showToast("Blog deleted successfully!");
    await loadData();
  };

  // ── Project CRUD ──────────────────────────────────────────────────────────

  const saveProject = async (project: Project) => {
    const res = await fetch("/api/admin/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(project),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to save project");
    showToast(`Project ${data.action || "saved"} successfully!`);
    setProjectModal(null);
    await loadData();
  };

  const deleteProject = async (slug: string) => {
    const res = await fetch(`/api/admin/projects?slug=${encodeURIComponent(slug)}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Delete failed", "error");
      return;
    }
    showToast("Project deleted successfully!");
    await loadData();
  };

  // ── Career CRUD ───────────────────────────────────────────────────────────

  const saveCareer = async (career: CareerOpening) => {
    const res = await fetch("/api/admin/careers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(career),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Failed to save career opening");
    showToast(`Opening ${data.action || "saved"} successfully!`);
    setCareerModal(null);
    await loadData();
  };

  const deleteCareer = async (id: string) => {
    const res = await fetch(`/api/admin/careers?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Delete failed", "error");
      return;
    }
    showToast("Opening deleted successfully!");
    await loadData();
  };

  // ── Application CRUD ──────────────────────────────────────────────────────

  const updateApplicationStatus = async (app: JobApplication, newStatus: string) => {
    // Optimistic UI update so the table never flashes empty
    setApplications((prev) =>
      prev.map((item) => (item.id === app.id ? { ...item, status: newStatus } : item))
    );
    if (applicationModal && applicationModal.id === app.id) {
      setApplicationModal({ ...applicationModal, status: newStatus });
    }

    try {
      const res = await fetch("/api/admin/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...app, status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update status");
      if (data.emailSent) {
        showToast(`Status updated to "${newStatus}" & email sent to ${app.email}!`);
      } else if (data.emailWarning) {
        showToast(`Status updated to "${newStatus}" (${data.emailWarning})`, "error");
      } else {
        showToast(`Status updated to "${newStatus}"!`);
      }
    } catch (err: any) {
      showToast(err.message || "Update failed", "error");
      await loadData(); // Revert on actual failure
    }
  };

  const deleteApplication = async (id: string) => {
    const res = await fetch(`/api/admin/applications?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Delete failed", "error");
      return;
    }
    showToast("Application deleted successfully!");
    setApplicationModal(null);
    await loadData();
  };

  // ── Enquiry Actions (Status & Direct Email Reply) ───────────────────────────

  const [replyTexts, setReplyTexts] = useState<Record<string, string>>({});
  const [sendingReplyId, setSendingReplyId] = useState<string | null>(null);
  const [expandedEnquiries, setExpandedEnquiries] = useState<Record<string, boolean>>({});

  const toggleEnquiryExpanded = (id: string) => {
    setExpandedEnquiries((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const updateEnquiryStatus = async (enquiry: Enquiry, newStatus: string) => {
    // Optimistic UI update
    setEnquiries((prev) =>
      prev.map((e) => (e.id === enquiry.id ? { ...e, status: newStatus } : e))
    );
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...enquiry, status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update status");
      if (data.emailSent) {
        showToast(`Inquiry updated to "${newStatus}" & email sent to ${enquiry.email}!`);
      } else if (data.emailWarning) {
        showToast(`Inquiry updated to "${newStatus}" (${data.emailWarning})`, "error");
      } else {
        showToast(`Inquiry status updated to "${newStatus}"!`);
      }
    } catch (err: any) {
      showToast(err.message || "Failed to update inquiry", "error");
      await loadData();
    }
  };

  const sendEnquiryReply = async (enquiry: Enquiry) => {
    const text = replyTexts[enquiry.id]?.trim();
    if (!text) {
      showToast("Please type a reply message first", "error");
      return;
    }

    setSendingReplyId(enquiry.id);
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...enquiry,
          replyMessage: text,
          status: "Replied",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send email");

      if (data.emailWarning && !data.emailSent) {
        showToast(`Reply saved, but email failed: ${data.emailWarning}`, "error");
      } else {
        showToast(`Reply sent to ${enquiry.email}!`);
      }
      // Update status to Replied locally
      setEnquiries((prev) =>
        prev.map((e) => (e.id === enquiry.id ? { ...e, status: "Replied" } : e))
      );
      setReplyTexts((prev) => ({ ...prev, [enquiry.id]: "" }));
    } catch (err: any) {
      showToast(err.message || "Failed to send reply email", "error");
    } finally {
      setSendingReplyId(null);
    }
  };

  // ── Comment Moderation & Newsletter Subscribers ─────────────────────────────

  const updateCommentStatus = async (comment: BlogCommentItem, newStatus: string) => {
    setComments((prev) =>
      prev.map((c) => (c.id === comment.id ? { ...c, status: newStatus } : c))
    );
    try {
      const res = await fetch("/api/admin/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...comment, status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update comment");
      showToast(`Comment marked as "${newStatus}"!`);
    } catch (err: any) {
      showToast(err.message || "Failed to update comment", "error");
      await loadData();
    }
  };

  const deleteComment = async (id: string) => {
    const res = await fetch(`/api/admin/comments?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Delete failed", "error");
      return;
    }
    showToast("Comment deleted successfully!");
    await loadData();
  };

  const updateSubscriberStatus = async (sub: SubscriberItem, newStatus: string) => {
    setSubscribers((prev) =>
      prev.map((s) => (s.id === sub.id ? { ...s, status: newStatus } : s))
    );
    try {
      const res = await fetch("/api/admin/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...sub, status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update subscriber");
      showToast(`Subscriber marked as "${newStatus}"!`);
    } catch (err: any) {
      showToast(err.message || "Failed to update subscriber", "error");
      await loadData();
    }
  };

  const deleteSubscriber = async (id: string) => {
    const res = await fetch(`/api/admin/subscribers?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Delete failed", "error");
      return;
    }
    showToast("Subscriber deleted successfully!");
    await loadData();
  };

  // ── Filter ────────────────────────────────────────────────────────────────

  const filteredBlogs = blogs.filter((b) =>
    b.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.category?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredProjects = projects.filter((p) =>
    p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.client?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredCareers = careers.filter((c) =>
    c.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.experience?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredApplications = applications.filter((a) =>
    a.fullName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.applyingFor?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    a.phone?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredComments = comments.filter((c) => {
    const q = searchQuery.toLowerCase();
    return (
      c.name?.toLowerCase().includes(q) ||
      c.email?.toLowerCase().includes(q) ||
      c.slug?.toLowerCase().includes(q) ||
      c.message?.toLowerCase().includes(q)
    );
  });
  const filteredSubscribers = subscribers.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      s.email?.toLowerCase().includes(q) ||
      s.name?.toLowerCase().includes(q) ||
      s.source?.toLowerCase().includes(q)
    );
  });
  const filteredEnquiries = enquiries.filter((e) => {
    const q = searchQuery.toLowerCase();
    return (
      e.name?.toLowerCase().includes(q) ||
      e.email?.toLowerCase().includes(q) ||
      e.service?.toLowerCase().includes(q) ||
      e.company?.toLowerCase().includes(q) ||
      e.country?.toLowerCase().includes(q) ||
      e.message?.toLowerCase().includes(q) ||
      e.id?.toLowerCase().includes(q)
    );
  });

  // ─────────────────────────────────────────────────────────────────────────
  // LOADING / AUTH STATES
  // ─────────────────────────────────────────────────────────────────────────

  if (isAuthenticated === null) {
    return (
      <div style={{ minHeight: "100vh", background: "#f8f9fb", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Source Sans 3',sans-serif" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 48, height: 48, border: `3px solid ${MCT_BLUE}`, borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto 16px" }} />
          <div style={{ color: "#6b7280", fontSize: "14px" }}>Loading MCT Admin...</div>
        </div>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // LOGIN PAGE
  // ─────────────────────────────────────────────────────────────────────────

  if (!isAuthenticated) {
    return (
      <div style={{ minHeight: "100vh", background: MCT_NAVY, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", fontFamily: "'Source Sans 3', sans-serif", position: "relative", overflow: "hidden" }}>
        {/* Subtle Porto Website Pattern Backdrop */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url('/puzzle-and-dots.png')", backgroundRepeat: "repeat", opacity: 0.12, pointerEvents: "none" }} />

        <div className="admin-login-card" style={{ background: "#fff", borderRadius: "0px", width: "100%", maxWidth: "440px", overflow: "hidden", boxShadow: "0 32px 80px rgba(0,0,0,0.4)", position: "relative", border: "1px solid rgba(255,255,255,0.12)" }}>
          {/* Top accent */}
          <div style={{ height: "4px", background: MCT_BLUE }} />

          {/* Header section */}
          <div style={{ background: MCT_NAVY, borderBottom: `3px solid ${MCT_BLUE}`, padding: "36px 32px 28px", textAlign: "center" }}>
            <div style={{ marginBottom: "16px", display: "flex", justifyContent: "center" }}>
              <div style={{ background: "#ffffff", padding: "8px 16px", borderRadius: "0px", display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(0,0,0,0.15)" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/mct_icon.png" alt="MCT IT Solutions" style={{ height: "44px", width: "auto", maxWidth: "100%", objectFit: "contain" }} />
              </div>
            </div>
            <div style={{ color: "#fff", fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: "22px", letterSpacing: "2px", marginBottom: "6px" }}>
              ADMIN PANEL
            </div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}>Secure Access — MCT IT Solutions</div>
          </div>

          {/* Form */}
          <div className="admin-login-body" style={{ padding: "32px 40px 40px" }}>
            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
              <div>
                <label style={{ display: "block", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "11px", color: "#374151", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Email Address
                </label>
                <div style={{ position: "relative" }}>
                  <Mail size={16} color="#9ca3af" style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)" }} />
                  <input
                    id="admin-username"
                    type="email"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="admin@mctitsolutions.com"
                    required
                    style={{ width: "100%", padding: "12px 14px 12px 42px", border: `1.5px solid ${loginError ? MCT_RED : "#e5e7eb"}`, borderRadius: "0px", fontFamily: "'Source Sans 3',sans-serif", fontSize: "14px", outline: "none", boxSizing: "border-box", transition: "border 0.2s" }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "11px", color: "#374151", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "1px" }}>
                  Password
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••••••"
                    required
                    style={{ width: "100%", padding: "12px 44px 12px 14px", border: `1.5px solid ${loginError ? MCT_RED : "#e5e7eb"}`, borderRadius: "0px", fontFamily: "'Source Sans 3',sans-serif", fontSize: "14px", outline: "none", boxSizing: "border-box" }}
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#9ca3af", display: "flex" }}>
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 14px", background: "#fef2f2", borderRadius: "0px", border: "1px solid #fecaca" }}>
                  <AlertCircle size={14} color={MCT_RED} />
                  <span style={{ fontSize: "13px", color: "#991b1b", fontFamily: "'Source Sans 3',sans-serif" }}>{loginError}</span>
                </div>
              )}

              <button
                id="admin-login-btn"
                type="submit"
                disabled={loggingIn}
                style={{ padding: "14px", borderRadius: "0px", border: "none", background: loggingIn ? "#93c5fd" : `#0b1b3d`, color: "#fff", cursor: loggingIn ? "not-allowed" : "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: "14px", letterSpacing: "1px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", transition: "all 0.2s" }}
              >
                {loggingIn ? (
                  <>
                    <div style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                    Signing In...
                  </>
                ) : (
                  <>Sign In <ChevronRight size={16} /></>
                )}
              </button>
            </form>
          </div>
        </div>

        <style>{`
          @keyframes spin { to { transform: rotate(360deg); } }
          @keyframes slideUp { from { transform: translateY(20px); opacity:0; } to { transform: translateY(0); opacity:1; } }
        `}</style>
      </div>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────
  // MAIN ADMIN LAYOUT
  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f5f6fa", fontFamily: "'Source Sans 3', sans-serif", position: "relative" }}>

      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 998,
            display: "none",
          }}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`admin-sidebar ${sidebarOpen ? "open" : "collapsed"}`}
        style={{
          width: sidebarOpen ? 280 : 76,
          background: "#ffffff",
          borderRight: "1px solid #e5e7eb",
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          transition: "width 0.3s ease, transform 0.3s ease",
          overflow: "hidden",
          position: "sticky",
          top: 0,
          height: "100vh",
          zIndex: 999,
          boxShadow: "0 4px 20px rgba(0,0,0,0.03)",
        }}
      >
        {/* Header matching website drawer style */}
        <div style={{ padding: sidebarOpen ? "22px 20px 16px" : "18px 10px 14px", borderBottom: "1px solid #f1f5f9" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px" }}>
            {sidebarOpen ? (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", padding: "4px 0" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/mct_icon.png" alt="MCT IT Solutions" style={{ height: "54px", width: "auto", maxWidth: "100%", objectFit: "contain" }} />
              </div>
            ) : (
              <div style={{ width: 48, height: 48, borderRadius: "0px", background: "#f8fafc", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", padding: "4px", margin: "0 auto" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/mct_icon.png" alt="MCT" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              </div>
            )}

            {sidebarOpen && (
              <button
                className="admin-mobile-close-btn"
                onClick={() => setSidebarOpen(false)}
                style={{ background: "transparent", border: "none", color: "#64748b", cursor: "pointer", display: "none", padding: "4px", borderRadius: "0px" }}
              >
                <X size={20} />
              </button>
            )}
          </div>

          {sidebarOpen && (
            <div style={{ marginTop: "14px", padding: "8px 14px", background: "#f0f9ff", borderRadius: "0px", border: "1px solid #e0f2fe", borderLeft: `4px solid ${MCT_BLUE}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ color: MCT_BLUE, fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: "11px", letterSpacing: "1px" }}>MCT ADMIN</span>
              <span style={{ color: "#64748b", fontSize: "10px", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 600 }}>Portal</span>
            </div>
          )}
        </div>

        {/* Navigation - Exact website mobile navbar square style */}
        <nav style={{ flex: 1, padding: "16px 12px", display: "flex", flexDirection: "column", gap: "4px", overflowY: "auto" }}>
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                className={`admin-nav-item${isActive ? " active" : ""}`}
                onClick={() => {
                  setActiveTab(item.id);
                  if (typeof window !== "undefined" && window.innerWidth < 1024) {
                    setSidebarOpen(false);
                  }
                }}
                title={!sidebarOpen ? item.label : undefined}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: sidebarOpen ? "12px 14px" : "12px",
                  borderRadius: "0px",
                  borderTop: "1px solid transparent",
                  borderRight: "1px solid transparent",
                  borderBottom: isActive ? "1px solid transparent" : "1px solid #f1f5f9",
                  borderLeft: isActive ? `4px solid ${MCT_BLUE}` : "4px solid transparent",
                  cursor: "pointer",
                  transition: "all 0.15s",
                  textAlign: "left",
                  width: "100%",
                  justifyContent: sidebarOpen ? "flex-start" : "center",
                  position: "relative",
                }}
              >
                <item.icon size={18} className="admin-nav-icon" style={{ flexShrink: 0 }} />
                {sidebarOpen && (
                  <>
                    <span style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", letterSpacing: "0.7px", textTransform: "uppercase", flex: 1 }}>
                      {item.label}
                    </span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "0px",
                          background: MCT_BLUE,
                          flexShrink: 0,
                        }}
                      />
                    )}
                  </>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer with Website Button matching 'Get in Touch' button */}
        <div style={{ padding: "14px 12px", borderTop: "1px solid #f1f5f9", display: "flex", flexDirection: "column", gap: "8px", background: "#fafafa" }}>
          {sidebarOpen ? (
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "10px 16px",
                borderRadius: "0px",
                background: MCT_BLUE,
                color: "#ffffff",
                textDecoration: "none",
                fontFamily: "'Montserrat',sans-serif",
                fontWeight: 700,
                fontSize: "13px",
                boxShadow: "0 2px 6px rgba(52,130,185,0.3)",
                transition: "all 0.15s",
              }}
            >
              <Globe size={15} />
              <span>View Website</span>
            </a>
          ) : (
            <a href="/" target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "10px", borderRadius: "0px", color: MCT_BLUE, background: "#eff6ff" }}>
              <Globe size={18} />
            </a>
          )}
          <button
            onClick={handleLogout}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: sidebarOpen ? "8px 14px" : "8px",
              borderRadius: "0px",
              border: "none",
              background: "transparent",
              color: "#64748b",
              cursor: "pointer",
              transition: "all 0.15s",
              justifyContent: sidebarOpen ? "flex-start" : "center",
              width: "100%",
              fontFamily: "'Source Sans 3',sans-serif",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            <LogOut size={15} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Top Bar */}
        <header className="admin-header" style={{ background: "#fff", borderBottom: "1px solid #f0f0f0", padding: "0 28px", height: "64px", display: "flex", alignItems: "center", gap: "16px", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background: "none", border: "none", cursor: "pointer", color: "#6b7280", display: "flex", padding: "6px" }}>
            <Menu size={20} />
          </button>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: "18px", color: "#111827" }}>
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
              </span>
              {!googleConfigured && (
                <Badge label="Google Sheets not configured" color="#d97706" />
              )}
            </div>
          </div>

          {/* Search */}
          {activeTab !== "dashboard" && (
            <div className="admin-search-box" style={{ position: "relative", width: "260px" }}>
              <Search size={16} color="#9ca3af" style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${activeTab}...`}
                style={{ width: "100%", padding: "8px 12px 8px 36px", border: "1.5px solid #cbd5e1", borderRadius: "0px", fontFamily: "'Source Sans 3',sans-serif", fontSize: "13px", outline: "none", boxSizing: "border-box" }}
              />
            </div>
          )}

          {/* Action Button */}
          {activeTab === "blogs" && (
            <button onClick={() => setBlogModal("new")} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "9px 18px", borderRadius: "0px", border: "none", background: MCT_BLUE, color: "#fff", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", whiteSpace: "nowrap" }}>
              <Plus size={15} /> New Blog
            </button>
          )}
          {activeTab === "projects" && (
            <button onClick={() => setProjectModal("new")} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "9px 18px", borderRadius: "0px", border: "none", background: MCT_BLUE, color: "#fff", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", whiteSpace: "nowrap" }}>
              <Plus size={15} /> New Project
            </button>
          )}
          {activeTab === "careers" && (
            <button onClick={() => setCareerModal("new")} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "9px 18px", borderRadius: "0px", border: "none", background: MCT_BLUE, color: "#fff", cursor: "pointer", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", whiteSpace: "nowrap" }}>
              <Plus size={15} /> New Opening
            </button>
          )}

          {/* Refresh */}
          <button onClick={loadData} title="Refresh data" style={{ background: "#f5f6fa", border: "1.5px solid #e5e7eb", borderRadius: "0px", padding: "8px", cursor: "pointer", color: "#6b7280", display: "flex" }}>
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          </button>
        </header>

        {/* Page Content */}
        <div className="admin-page-content" style={{ flex: 1, padding: "28px", overflowY: "auto" }}>
          {loading ? (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "300px", gap: "12px", color: "#6b7280" }}>
              <div style={{ width: 32, height: 32, border: `2px solid ${MCT_BLUE}`, borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
              <span style={{ fontSize: "15px" }}>Loading data...</span>
            </div>
          ) : (
            <>
              {/* ── Dashboard ── */}
              {activeTab === "dashboard" && (
                <Dashboard
                  blogs={blogs}
                  projects={projects}
                  careers={careers}
                  applications={applications}
                  comments={comments}
                  subscribers={subscribers}
                  enquiries={enquiries}
                  googleConfigured={googleConfigured}
                  spreadsheetId={spreadsheetId}
                />
              )}

              {/* ── Blogs ── */}
              {activeTab === "blogs" && (
                <div style={{ background: "#fff", borderRadius: "0px", border: "1px solid #f0f0f0", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                  <div className="admin-table-container" style={{ overflowX: "auto", width: "100%" }}>
                    <table style={{ width: "100%", minWidth: "680px", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "#f9fafb", borderBottom: "1px solid #f0f0f0" }}>
                        {["Title", "Category", "Date", "Tags", "Status", "Actions"].map((h) => (
                          <th key={h} style={{ padding: "14px 18px", textAlign: "left", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "11px", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.7px" }}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBlogs.length === 0 ? (
                        <tr>
                          <td colSpan={6} style={{ padding: "60px", textAlign: "center", color: "#9ca3af", fontFamily: "'Source Sans 3',sans-serif", fontSize: "14px" }}>
                            {searchQuery ? "No blogs match your search." : "No blogs yet. Click \"New Blog\" to add one."}
                          </td>
                        </tr>
                      ) : (
                        filteredBlogs.map((blog, i) => (
                          <tr key={blog.slug} style={{ borderBottom: i < filteredBlogs.length - 1 ? "1px solid #f9fafb" : "none", transition: "background 0.15s" }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#fafbfc")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          >
                            <td style={{ padding: "16px 18px" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                {blog.image ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img src={blog.image} alt="" style={{ width: 44, height: 44, borderRadius: "0px", objectFit: "cover", border: "1px solid #f0f0f0", flexShrink: 0 }} />
                                ) : (
                                  <div style={{ width: 44, height: 44, borderRadius: "0px", background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                    <FileText size={18} color={MCT_BLUE} />
                                  </div>
                                )}
                                <div>
                                  <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", color: "#111827", marginBottom: "2px" }}>{blog.title}</div>
                                  <div style={{ fontSize: "11px", color: "#9ca3af", fontFamily: "monospace" }}>{blog.slug}</div>
                                </div>
                              </div>
                            </td>
                            <td style={{ padding: "16px 18px" }}>
                              {blog.category && <Badge label={blog.category} />}
                            </td>
                            <td style={{ padding: "16px 18px" }}>
                              <div style={{ fontSize: "13px", color: "#374151", fontFamily: "'Source Sans 3',sans-serif" }}>{formatDate(blog.date)}</div>
                              <div style={{ fontSize: "11px", color: "#9ca3af" }}>{blog.readTime}</div>
                            </td>
                            <td style={{ padding: "16px 18px" }}>
                              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                                {(blog.tags || []).slice(0, 2).map((tag) => (
                                  <Badge key={tag} label={tag} color="#6b7280" />
                                ))}
                                {(blog.tags || []).length > 2 && (
                                  <span style={{ fontSize: "11px", color: "#9ca3af" }}>+{(blog.tags || []).length - 2}</span>
                                )}
                              </div>
                            </td>
                            <td style={{ padding: "16px 18px" }}>
                              <StatusBadge published={blog.published} />
                            </td>
                            <td style={{ padding: "16px 18px" }}>
                              <div style={{ display: "flex", gap: "6px" }}>
                                <button
                                  onClick={() => setBlogModal(blog)}
                                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "6px 12px", borderRadius: "0px", border: `1px solid ${MCT_BLUE}30`, background: `${MCT_BLUE}08`, color: MCT_BLUE, cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "12px" }}
                                >
                                  <Pencil size={12} /> Edit
                                </button>
                                <button
                                  onClick={() => setConfirmDelete({ entity: "blogs", key: blog.slug, label: blog.title })}
                                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "6px 12px", borderRadius: "0px", border: `1px solid ${MCT_RED}30`, background: `${MCT_RED}08`, color: MCT_RED, cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "12px" }}
                                >
                                  <Trash2 size={12} /> Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                  </div>
                </div>
              )}

              {/* ── Projects ── */}
              {activeTab === "projects" && (
                <div style={{ background: "#fff", borderRadius: "0px", border: "1px solid #f0f0f0", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                  <div className="admin-table-container" style={{ overflowX: "auto", width: "100%" }}>
                    <table style={{ width: "100%", minWidth: "750px", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "#f9fafb", borderBottom: "1px solid #f0f0f0" }}>
                        {["Project", "Client", "Location", "Year", "Tags", "Actions"].map((h) => (
                          <th key={h} style={{ padding: "14px 18px", textAlign: "left", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "11px", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.7px" }}>
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProjects.length === 0 ? (
                        <tr>
                          <td colSpan={6} style={{ padding: "60px", textAlign: "center", color: "#9ca3af", fontFamily: "'Source Sans 3',sans-serif", fontSize: "14px" }}>
                            {searchQuery ? "No projects match your search." : "No projects yet. Click \"New Project\" to add one."}
                          </td>
                        </tr>
                      ) : (
                        filteredProjects.map((proj, i) => (
                          <tr key={proj.slug} style={{ borderBottom: i < filteredProjects.length - 1 ? "1px solid #f9fafb" : "none" }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = "#fafbfc")}
                            onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                          >
                            <td style={{ padding: "16px 18px" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                {proj.image ? (
                                  // eslint-disable-next-line @next/next/no-img-element
                                  <img src={proj.image} alt="" style={{ width: 44, height: 44, borderRadius: "0px", objectFit: "cover", border: "1px solid #f0f0f0", flexShrink: 0 }} />
                                ) : (
                                  <div style={{ width: 44, height: 44, borderRadius: "0px", background: "#f5f3ff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                    <Briefcase size={18} color="#7c3aed" />
                                  </div>
                                )}
                                <div>
                                  <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", color: "#111827", marginBottom: "2px" }}>{proj.name}</div>
                                  <div style={{ fontSize: "11px", color: "#9ca3af" }}>{proj.solutionCategory}</div>
                                </div>
                              </div>
                            </td>
                            <td style={{ padding: "16px 18px", fontSize: "13px", color: "#374151", fontFamily: "'Source Sans 3',sans-serif" }}>{proj.client}</td>
                            <td style={{ padding: "16px 18px", fontSize: "13px", color: "#374151", fontFamily: "'Source Sans 3',sans-serif" }}>{proj.location}</td>
                            <td style={{ padding: "16px 18px", fontSize: "13px", color: "#374151", fontFamily: "'Source Sans 3',sans-serif" }}>{proj.year}</td>
                            <td style={{ padding: "16px 18px" }}>
                              <div style={{ display: "flex", flexWrap: "wrap", gap: "4px" }}>
                                {(proj.tags || []).slice(0, 2).map((tag) => (
                                  <Badge key={tag} label={tag} color="#7c3aed" />
                                ))}
                                {(proj.tags || []).length > 2 && (
                                  <span style={{ fontSize: "11px", color: "#9ca3af" }}>+{(proj.tags || []).length - 2}</span>
                                )}
                              </div>
                            </td>
                            <td style={{ padding: "16px 18px" }}>
                              <div style={{ display: "flex", gap: "6px" }}>
                                <button
                                  onClick={() => setProjectModal(proj)}
                                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "6px 12px", borderRadius: "0px", border: `1px solid ${MCT_BLUE}30`, background: `${MCT_BLUE}08`, color: MCT_BLUE, cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "12px" }}
                                >
                                  <Pencil size={12} /> Edit
                                </button>
                                <button
                                  onClick={() => setConfirmDelete({ entity: "projects", key: proj.slug, label: proj.name })}
                                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "6px 12px", borderRadius: "0px", border: `1px solid ${MCT_RED}30`, background: `${MCT_RED}08`, color: MCT_RED, cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "12px" }}
                                >
                                  <Trash2 size={12} /> Delete
                                </button>
                                <a
                                  href={`/case-studies/${proj.slug}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  style={{ display: "flex", alignItems: "center", gap: "5px", padding: "6px 12px", borderRadius: "0px", border: "1px solid #e5e7eb", background: "#f9fafb", color: "#374151", textDecoration: "none", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "12px" }}
                                >
                                  <ArrowUpRight size={12} /> View
                                </a>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                  </div>
                </div>
              )}

              {/* ── Careers ── */}
              {activeTab === "careers" && (
                <div style={{ background: "#fff", borderRadius: "0px", border: "1px solid #f0f0f0", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                  <div className="admin-table-container" style={{ overflowX: "auto", width: "100%" }}>
                    <table style={{ width: "100%", minWidth: "750px", borderCollapse: "collapse" }}>
                      <thead>
                        <tr style={{ background: "#f9fafb", borderBottom: "1px solid #f0f0f0" }}>
                          {["Job Position", "Experience", "Location", "Qualification", "Status", "Actions"].map((h) => (
                            <th key={h} style={{ padding: "14px 18px", textAlign: "left", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "11px", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.7px" }}>
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {filteredCareers.length === 0 ? (
                          <tr>
                            <td colSpan={6} style={{ padding: "60px", textAlign: "center", color: "#9ca3af", fontFamily: "'Source Sans 3',sans-serif", fontSize: "14px" }}>
                              {searchQuery ? "No job openings match your search." : "No job openings yet. Click \"New Opening\" to create one."}
                            </td>
                          </tr>
                        ) : (
                          filteredCareers.map((c, i) => (
                            <tr
                              key={c.id}
                              style={{ borderBottom: i < filteredCareers.length - 1 ? "1px solid #f9fafb" : "none", transition: "background 0.15s" }}
                              onMouseEnter={(e) => (e.currentTarget.style.background = "#fafbfc")}
                              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                            >
                              <td style={{ padding: "16px 18px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                  <div style={{ width: 40, height: 40, borderRadius: "0px", background: "#ecfdf5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                    <User size={18} color="#059669" />
                                  </div>
                                  <div>
                                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "14px", color: "#111827", marginBottom: "2px" }}>
                                      {c.title}
                                    </div>
                                    <div style={{ fontSize: "11px", color: "#9ca3af", fontFamily: "monospace" }}>
                                      ID: {c.id}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td style={{ padding: "16px 18px", fontSize: "13px", color: "#374151", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 600 }}>
                                {c.experience || "—"}
                              </td>
                              <td style={{ padding: "16px 18px", fontSize: "13px", color: "#374151", fontFamily: "'Source Sans 3',sans-serif" }}>
                                {c.location || "—"}
                              </td>
                              <td style={{ padding: "16px 18px", fontSize: "13px", color: "#6b7280", fontFamily: "'Source Sans 3',sans-serif" }}>
                                {c.qualification || "—"}
                              </td>
                              <td style={{ padding: "16px 18px" }}>
                                <StatusBadge published={Boolean(c.published)} />
                              </td>
                              <td style={{ padding: "16px 18px" }}>
                                <div style={{ display: "flex", gap: "6px" }}>
                                  <button
                                    onClick={() => setCareerModal(c)}
                                    style={{ display: "flex", alignItems: "center", gap: "5px", padding: "6px 12px", borderRadius: "0px", border: `1px solid ${MCT_BLUE}30`, background: `${MCT_BLUE}08`, color: MCT_BLUE, cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "12px" }}
                                  >
                                    <Pencil size={12} /> Edit
                                  </button>
                                  <button
                                    onClick={() => setConfirmDelete({ entity: "careers", key: c.id, label: c.title })}
                                    style={{ display: "flex", alignItems: "center", gap: "5px", padding: "6px 12px", borderRadius: "0px", border: `1px solid ${MCT_RED}30`, background: `${MCT_RED}08`, color: MCT_RED, cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "12px" }}
                                  >
                                    <Trash2 size={12} /> Delete
                                  </button>
                                  <a
                                    href="/about/careers"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ display: "flex", alignItems: "center", gap: "5px", padding: "6px 12px", borderRadius: "0px", border: "1px solid #e5e7eb", background: "#f9fafb", color: "#374151", textDecoration: "none", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "12px" }}
                                  >
                                    <ArrowUpRight size={12} /> View Page
                                  </a>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ── Applications ── */}
              {activeTab === "applications" && (
                <div style={{ background: "#fff", borderRadius: "0px", border: "1px solid #f0f0f0", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                  <div className="admin-table-container" style={{ overflowX: "auto", width: "100%" }}>
                    <table style={{ width: "100%", minWidth: "900px", borderCollapse: "collapse" }}>
                      <thead>
                        <tr style={{ background: "#f9fafb", borderBottom: "1px solid #f0f0f0" }}>
                          {["Applicant", "Position / Role", "Experience", "Notice Period", "Contact Info", "Applied Date", "Status", "Actions"].map((h) => (
                            <th key={h} style={{ padding: "14px 18px", textAlign: "left", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "11px", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.7px", whiteSpace: "nowrap" }}>
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {filteredApplications.length === 0 ? (
                          <tr>
                            <td colSpan={8} style={{ padding: "60px", textAlign: "center", color: "#9ca3af", fontFamily: "'Source Sans 3',sans-serif", fontSize: "14px" }}>
                              {searchQuery ? "No job applications match your search." : "No job applications submitted yet. Candidate submissions from the Careers page will appear here."}
                            </td>
                          </tr>
                        ) : (
                          filteredApplications.map((app, i) => (
                            <tr
                              key={app.id || i}
                              style={{ borderBottom: i < filteredApplications.length - 1 ? "1px solid #f9fafb" : "none", transition: "background 0.15s" }}
                              onMouseEnter={(e) => (e.currentTarget.style.background = "#fafbfc")}
                              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                            >
                              <td style={{ padding: "16px 18px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                  <div style={{ width: 36, height: 36, borderRadius: "0px", background: "#f0f9ff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                                    <User size={16} color="#0284c7" />
                                  </div>
                                  <div>
                                    <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", color: "#111827" }}>
                                      {app.fullName}
                                    </div>
                                    <div style={{ fontSize: "11px", color: "#6b7280" }}>
                                      {app.currentLocation || "Location N/A"}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td style={{ padding: "16px 18px" }}>
                                <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", color: "#111827" }}>
                                  {app.applyingFor}
                                </div>
                                <div style={{ fontSize: "11px", color: MCT_BLUE, fontWeight: 600 }}>
                                  {app.areaOfInterest || "General"}
                                </div>
                              </td>
                              <td style={{ padding: "16px 18px", fontSize: "13px", color: "#374151", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 600 }}>
                                {app.totalExperience || "—"}
                              </td>
                              <td style={{ padding: "16px 18px", fontSize: "13px", color: "#4b5563", fontFamily: "'Source Sans 3',sans-serif" }}>
                                {app.noticePeriod || "—"}
                              </td>
                              <td style={{ padding: "16px 18px" }}>
                                <div style={{ fontSize: "12px", color: MCT_BLUE, fontWeight: 600, fontFamily: "'Source Sans 3',sans-serif" }}>
                                  <a href={`mailto:${app.email}`} style={{ color: MCT_BLUE, textDecoration: "none" }}>{app.email}</a>
                                </div>
                                <div style={{ fontSize: "12px", color: "#6b7280", fontFamily: "'Source Sans 3',sans-serif" }}>
                                  {app.phone && app.phone !== "#ERROR!" ? (
                                    <a href={`tel:${app.phone}`} style={{ color: "#4b5563", textDecoration: "none" }}>{app.phone}</a>
                                  ) : (
                                    <span style={{ color: "#9ca3af", fontStyle: "italic" }}>Phone not provided</span>
                                  )}
                                </div>
                              </td>
                              <td style={{ padding: "16px 18px", fontSize: "12px", color: "#6b7280", fontFamily: "'Source Sans 3',sans-serif", whiteSpace: "nowrap" }}>
                                {formatDate(app.submittedAt)}
                              </td>
                              <td style={{ padding: "16px 18px" }}>
                                <select
                                  value={app.status || "New"}
                                  onChange={(e) => updateApplicationStatus(app, e.target.value)}
                                  style={{
                                    padding: "4px 8px",
                                    borderRadius: "0px",
                                    border: "1px solid #e5e7eb",
                                    fontSize: "12px",
                                    fontWeight: 700,
                                    fontFamily: "'Source Sans 3',sans-serif",
                                    color: (app.status === "Shortlisted" || app.status === "Hired") ? "#16a34a" : app.status === "Rejected" ? MCT_RED : "#0284c7",
                                    background: "#f9fafb",
                                    cursor: "pointer",
                                  }}
                                >
                                  <option value="New">New</option>
                                  <option value="Reviewing">Reviewing</option>
                                  <option value="Shortlisted">Shortlisted</option>
                                  <option value="Interview Scheduled">Interview Scheduled</option>
                                  <option value="Rejected">Rejected</option>
                                  <option value="Hired">Hired</option>
                                </select>
                              </td>
                              <td style={{ padding: "16px 18px" }}>
                                <div style={{ display: "flex", gap: "6px", flexWrap: "nowrap" }}>
                                  <button
                                    onClick={() => setApplicationModal(app)}
                                    style={{ display: "flex", alignItems: "center", gap: "5px", padding: "6px 12px", borderRadius: "0px", border: `1px solid ${MCT_BLUE}30`, background: `${MCT_BLUE}08`, color: MCT_BLUE, cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "12px" }}
                                  >
                                    <Eye size={12} /> View
                                  </button>
                                  {(() => {
                                    const { downloadUrl } = getResumeLinks(app.resumeFileName);
                                    if (!downloadUrl) return null;
                                    return (
                                      <a
                                        href={downloadUrl}
                                        download
                                        title="Download Candidate Resume"
                                        style={{ display: "flex", alignItems: "center", gap: "5px", padding: "6px 10px", borderRadius: "0px", border: "1px solid #05966940", background: "#ecfdf5", color: "#059669", textDecoration: "none", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "12px", whiteSpace: "nowrap" }}
                                      >
                                        <Download size={12} /> CV
                                      </a>
                                    );
                                  })()}
                                  <button
                                    onClick={() => setConfirmDelete({ entity: "applications", key: app.id, label: `${app.fullName} (${app.applyingFor})` })}
                                    style={{ display: "flex", alignItems: "center", gap: "5px", padding: "6px 10px", borderRadius: "0px", border: `1px solid ${MCT_RED}30`, background: `${MCT_RED}08`, color: MCT_RED, cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "12px" }}
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ── Blog Comments Moderation ── */}
              {activeTab === "comments" && (
                <div style={{ background: "#fff", borderRadius: "0px", border: "1px solid #f0f0f0", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                  <div className="admin-table-container" style={{ overflowX: "auto", width: "100%" }}>
                    <table style={{ width: "100%", minWidth: "760px", borderCollapse: "collapse" }}>
                      <thead>
                        <tr style={{ background: "#f9fafb", borderBottom: "1px solid #f0f0f0" }}>
                          {["Author", "Article Slug", "Comment", "Submitted", "Status", "Actions"].map((h) => (
                            <th key={h} style={{ padding: "14px 18px", textAlign: "left", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "11px", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.7px" }}>
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {filteredComments.length === 0 ? (
                          <tr>
                            <td colSpan={6} style={{ padding: "48px", textAlign: "center", color: "#9ca3af", fontSize: "14px" }}>
                              No blog comments found. Reader comments submitted on blog posts will appear here for moderation.
                            </td>
                          </tr>
                        ) : (
                          filteredComments.map((c) => {
                            const st = c.status || "Pending";
                            const stColor =
                              st === "Approved"
                                ? "#16a34a"
                                : st === "Rejected" || st === "Spam"
                                ? MCT_RED
                                : "#d97706";
                            return (
                              <tr key={c.id} style={{ borderBottom: "1px solid #f9fafb" }}>
                                <td style={{ padding: "16px 18px" }}>
                                  <div style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", color: "#111827" }}>
                                    {c.name}
                                  </div>
                                  <div style={{ fontSize: "12px", color: MCT_BLUE }}>
                                    <a href={`mailto:${c.email}`} style={{ color: MCT_BLUE, textDecoration: "none" }}>{c.email}</a>
                                  </div>
                                </td>
                                <td style={{ padding: "16px 18px", fontSize: "12px", fontFamily: "monospace", color: "#334155" }}>
                                  <a
                                    href={`/blog/${c.slug}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ color: MCT_BLUE, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "4px" }}
                                  >
                                    <span>{c.slug}</span>
                                    <ArrowUpRight size={12} />
                                  </a>
                                </td>
                                <td style={{ padding: "16px 18px", maxWidth: "300px", fontSize: "13px", color: "#334155", lineHeight: 1.5, fontFamily: "'Source Sans 3',sans-serif" }}>
                                  {c.message}
                                </td>
                                <td style={{ padding: "16px 18px", fontSize: "12px", color: "#6b7280", whiteSpace: "nowrap" }}>
                                  {formatDate(c.submittedAt)}
                                </td>
                                <td style={{ padding: "16px 18px" }}>
                                  <select
                                    value={st}
                                    onChange={(e) => updateCommentStatus(c, e.target.value)}
                                    style={{
                                      padding: "5px 10px",
                                      borderRadius: "0px",
                                      border: "1px solid #cbd5e1",
                                      fontSize: "12px",
                                      fontWeight: 700,
                                      color: stColor,
                                      background: "#f8fafc",
                                      cursor: "pointer",
                                    }}
                                  >
                                    <option value="Pending">Pending</option>
                                    <option value="Approved">Approved</option>
                                    <option value="Rejected">Rejected</option>
                                    <option value="Spam">Spam</option>
                                  </select>
                                </td>
                                <td style={{ padding: "16px 18px" }}>
                                  <div style={{ display: "flex", gap: "6px", flexWrap: "nowrap" }}>
                                    {st !== "Approved" && (
                                      <button
                                        onClick={() => updateCommentStatus(c, "Approved")}
                                        style={{ display: "flex", alignItems: "center", gap: "4px", padding: "6px 10px", borderRadius: "0px", border: "1px solid #bbf7d0", background: "#f0fdf4", color: "#15803d", cursor: "pointer", fontWeight: 700, fontSize: "12px" }}
                                      >
                                        <CheckCircle size={12} /> Approve
                                      </button>
                                    )}
                                    <button
                                      onClick={() => setConfirmDelete({ entity: "comments", key: c.id, label: `Comment by ${c.name}` })}
                                      style={{ display: "flex", alignItems: "center", gap: "4px", padding: "6px 10px", borderRadius: "0px", border: `1px solid ${MCT_RED}30`, background: `${MCT_RED}08`, color: MCT_RED, cursor: "pointer", fontWeight: 700, fontSize: "12px" }}
                                    >
                                      <Trash2 size={12} />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ── Newsletter Subscribers ── */}
              {activeTab === "subscribers" && (
                <div style={{ background: "#fff", borderRadius: "0px", border: "1px solid #f0f0f0", overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                  <div className="admin-table-container" style={{ overflowX: "auto", width: "100%" }}>
                    <table style={{ width: "100%", minWidth: "680px", borderCollapse: "collapse" }}>
                      <thead>
                        <tr style={{ background: "#f9fafb", borderBottom: "1px solid #f0f0f0" }}>
                          {["Email Address", "Name", "Source", "Subscribed Date", "Status", "Actions"].map((h) => (
                            <th key={h} style={{ padding: "14px 18px", textAlign: "left", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "11px", color: "#6b7280", textTransform: "uppercase", letterSpacing: "0.7px" }}>
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {filteredSubscribers.length === 0 ? (
                          <tr>
                            <td colSpan={6} style={{ padding: "48px", textAlign: "center", color: "#9ca3af", fontSize: "14px" }}>
                              No newsletter subscribers yet. Subscriptions from the Blog page will appear here.
                            </td>
                          </tr>
                        ) : (
                          filteredSubscribers.map((sub) => {
                            const st = sub.status || "Active";
                            return (
                              <tr key={sub.id || sub.email} style={{ borderBottom: "1px solid #f9fafb" }}>
                                <td style={{ padding: "16px 18px", fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: "13px", color: MCT_BLUE }}>
                                  <a href={`mailto:${sub.email}`} style={{ color: MCT_BLUE, textDecoration: "none" }}>{sub.email}</a>
                                </td>
                                <td style={{ padding: "16px 18px", fontSize: "13px", color: "#111827" }}>
                                  {sub.name || "—"}
                                </td>
                                <td style={{ padding: "16px 18px" }}>
                                  <Badge label={sub.source || "blog"} color={MCT_BLUE} />
                                </td>
                                <td style={{ padding: "16px 18px", fontSize: "12px", color: "#6b7280", whiteSpace: "nowrap" }}>
                                  {formatDate(sub.subscribedAt)}
                                </td>
                                <td style={{ padding: "16px 18px" }}>
                                  <select
                                    value={st}
                                    onChange={(e) => updateSubscriberStatus(sub, e.target.value)}
                                    style={{
                                      padding: "5px 10px",
                                      borderRadius: "0px",
                                      border: "1px solid #cbd5e1",
                                      fontSize: "12px",
                                      fontWeight: 700,
                                      color: st === "Active" ? "#16a34a" : "#64748b",
                                      background: "#f8fafc",
                                      cursor: "pointer",
                                    }}
                                  >
                                    <option value="Active">Active</option>
                                    <option value="Unsubscribed">Unsubscribed</option>
                                  </select>
                                </td>
                                <td style={{ padding: "16px 18px" }}>
                                  <button
                                    onClick={() => setConfirmDelete({ entity: "subscribers", key: sub.id, label: sub.email })}
                                    style={{ display: "flex", alignItems: "center", gap: "4px", padding: "6px 10px", borderRadius: "0px", border: `1px solid ${MCT_RED}30`, background: `${MCT_RED}08`, color: MCT_RED, cursor: "pointer", fontWeight: 700, fontSize: "12px" }}
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ── Enquiries (Modern Expandable Inquiry & Reply Cards) ── */}
              {activeTab === "enquiries" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {!googleConfigured && (
                    <div style={{ padding: "16px 20px", background: "#fef2f2", borderRadius: "0px", border: "1px solid #fecaca", display: "flex", alignItems: "center", gap: "10px" }}>
                      <AlertCircle size={16} color={MCT_RED} />
                      <span style={{ fontSize: "13px", color: "#991b1b", fontFamily: "'Source Sans 3',sans-serif" }}>
                        Configure Google Sheets to see enquiries. Contact form submissions will be stored there.
                      </span>
                    </div>
                  )}

                  {filteredEnquiries.length === 0 ? (
                    <div style={{ background: "#fff", borderRadius: "0px", padding: "60px 20px", textAlign: "center", border: "1px solid #e2e8f0", color: "#9ca3af", fontFamily: "'Source Sans 3',sans-serif", fontSize: "14px" }}>
                      No inquiries found. Submissions from the Contact Us page will appear here.
                    </div>
                  ) : (
                    filteredEnquiries.map((enq) => {
                      const isReplied = enq.status === "Replied";
                      const isClosed = enq.status === "Closed";
                      const isInProgress = enq.status === "In Progress";
                      const isExpanded = Boolean(expandedEnquiries[enq.id]);

                      return (
                        <div
                          key={enq.id}
                          style={{
                            background: "#ffffff",
                            borderRadius: "0px",
                            border: isExpanded ? `1px solid ${MCT_BLUE}` : "1px solid #cbd5e1",
                            borderLeft: isExpanded ? `4px solid ${MCT_BLUE}` : "1px solid #cbd5e1",
                            boxShadow: isExpanded ? "0 4px 16px rgba(11,27,61,0.08)" : "0 1px 4px rgba(0,0,0,0.03)",
                            overflow: "hidden",
                            transition: "all 0.15s ease",
                          }}
                        >
                          {/* Collapsible Accordion Header Row */}
                          <button
                            type="button"
                            onClick={() => toggleEnquiryExpanded(enq.id)}
                            aria-expanded={isExpanded}
                            style={{
                              width: "100%",
                              textAlign: "left",
                              background: isExpanded ? "#f8fafc" : "#ffffff",
                              border: "none",
                              borderBottom: isExpanded ? "1px solid #e2e8f0" : "none",
                              padding: "16px 22px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              gap: "16px",
                              flexWrap: "wrap",
                              cursor: "pointer",
                              borderRadius: "0px",
                            }}
                          >
                            <div style={{ minWidth: 0, flex: "1 1 240px" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginBottom: "4px" }}>
                                <span style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: "15px", color: MCT_NAVY }}>
                                  {enq.service || "General Inquiry"}
                                </span>
                                <span style={{ fontFamily: "monospace", fontSize: "11px", color: "#64748b", background: "#f1f5f9", padding: "2px 6px", borderRadius: "0px", border: "1px solid #cbd5e1" }}>
                                  {enq.id}
                                </span>
                              </div>
                              <div style={{ fontSize: "13px", color: "#475569", fontFamily: "'Source Sans 3',sans-serif", wordBreak: "break-word" }}>
                                <strong style={{ color: "#1e293b" }}>{enq.name}</strong> &bull; {enq.email}
                                {enq.phone ? ` • ${enq.phone}` : ""}
                              </div>
                            </div>

                            <div style={{ display: "flex", alignItems: "center", gap: "14px", flexShrink: 0 }}>
                              <span
                                style={{
                                  display: "inline-block",
                                  padding: "4px 12px",
                                  borderRadius: "0px",
                                  fontSize: "11px",
                                  fontWeight: 700,
                                  textTransform: "uppercase",
                                  letterSpacing: "0.6px",
                                  background: isReplied ? "#f0fdf4" : isClosed ? "#f1f5f9" : isInProgress ? "#eff6ff" : "#fffbeb",
                                  color: isReplied ? "#15803d" : isClosed ? "#475569" : isInProgress ? "#1d4ed8" : "#d97706",
                                  border: `1px solid ${isReplied ? "#bbf7d0" : isClosed ? "#cbd5e1" : isInProgress ? "#bfdbfe" : "#fde68a"}`,
                                }}
                              >
                                {enq.status || "New"}
                              </span>
                              <span
                                aria-hidden="true"
                                style={{
                                  color: isExpanded ? MCT_BLUE : "#475569",
                                  fontSize: "12px",
                                  lineHeight: 1,
                                  userSelect: "none",
                                }}
                              >
                                {isExpanded ? "▲" : "▼"}
                              </span>
                            </div>
                          </button>

                          {/* Expandable Inquiry Body + Status + Reply */}
                          {isExpanded && (
                            <div>
                              {/* Client Metadata & Message Body */}
                              <div style={{ padding: "20px 22px", background: "#ffffff", borderBottom: "1px solid #e2e8f0" }}>
                                {(enq.company || enq.country || enq.phone) && (
                                  <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginBottom: "14px", fontSize: "12px", color: "#475569", fontFamily: "'Source Sans 3',sans-serif" }}>
                                    <span>
                                      Email:{" "}
                                      <a href={`mailto:${enq.email}`} style={{ color: MCT_BLUE, fontWeight: 600, textDecoration: "none" }}>
                                        {enq.email}
                                      </a>
                                    </span>
                                    {enq.phone && <span>Phone: <strong style={{ color: "#0f172a" }}>{enq.phone}</strong></span>}
                                    {enq.company && <span>Company: <strong style={{ color: "#0f172a" }}>{enq.company}</strong></span>}
                                    {enq.country && <span>Country: <strong style={{ color: "#0f172a" }}>{enq.country}</strong></span>}
                                  </div>
                                )}

                                <div style={{ padding: "16px 18px", background: "#f8fafc", border: "1px solid #cbd5e1", borderLeft: `4px solid ${MCT_BLUE}`, borderRadius: "0px" }}>
                                  <div style={{ fontSize: "11px", textTransform: "uppercase", fontWeight: 700, color: "#64748b", letterSpacing: "0.5px", marginBottom: "8px" }}>
                                    Client Message:
                                  </div>
                                  <p style={{ margin: 0, fontSize: "14px", lineHeight: "1.7", color: "#334155", fontFamily: "'Source Sans 3',sans-serif", whiteSpace: "pre-wrap" }}>
                                    {enq.message}
                                  </p>
                                </div>
                              </div>

                              {/* Status and Action Footer */}
                              <div style={{ padding: "18px 22px 22px", background: "#ffffff" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "16px", flexWrap: "wrap" }}>
                                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                    <span style={{ fontSize: "13px", fontWeight: 700, color: "#374151" }}>Status:</span>
                                    <select
                                      value={enq.status || "New"}
                                      onChange={(e) => updateEnquiryStatus(enq, e.target.value)}
                                      style={{
                                        padding: "6px 12px",
                                        borderRadius: "0px",
                                        border: "1.5px solid #cbd5e1",
                                        fontSize: "13px",
                                        fontFamily: "'Source Sans 3',sans-serif",
                                        fontWeight: 600,
                                        background: "#ffffff",
                                        cursor: "pointer",
                                      }}
                                    >
                                      <option value="New">New</option>
                                      <option value="In Progress">In Progress</option>
                                      <option value="Replied">Replied</option>
                                      <option value="Closed">Closed</option>
                                    </select>
                                  </div>

                                  <span style={{ fontSize: "12px", color: "#94a3b8" }}>
                                    Submitted on: {formatDate(enq.submittedAt)}
                                  </span>
                                </div>

                                {/* Reply Input Box */}
                                <div style={{ border: "1px solid #cbd5e1", borderRadius: "0px", padding: "16px", background: "#f8fafc" }}>
                                  <label style={{ display: "block", fontSize: "13px", fontWeight: 700, color: "#1e293b", marginBottom: "8px" }}>
                                    Reply to {enq.name} (<span style={{ color: MCT_BLUE }}>{enq.email}</span>)
                                  </label>
                                  <textarea
                                    value={replyTexts[enq.id] || ""}
                                    onChange={(e) => setReplyTexts((prev) => ({ ...prev, [enq.id]: e.target.value }))}
                                    placeholder="Write your email reply here..."
                                    rows={3}
                                    style={{
                                      width: "100%",
                                      padding: "10px 14px",
                                      borderRadius: "0px",
                                      border: "1px solid #cbd5e1",
                                      background: "#ffffff",
                                      fontSize: "13px",
                                      fontFamily: "'Source Sans 3',sans-serif",
                                      outline: "none",
                                      resize: "vertical",
                                      boxSizing: "border-box",
                                    }}
                                  />
                                  <div style={{ display: "flex", justifyContent: "flex-start", marginTop: "10px" }}>
                                    <button
                                      type="button"
                                      disabled={sendingReplyId === enq.id}
                                      onClick={() => sendEnquiryReply(enq)}
                                      style={{
                                        padding: "8px 18px",
                                        borderRadius: "0px",
                                        border: "none",
                                        background: sendingReplyId === enq.id ? "#94a3b8" : MCT_BLUE,
                                        color: "#ffffff",
                                        cursor: sendingReplyId === enq.id ? "not-allowed" : "pointer",
                                        fontSize: "13px",
                                        fontWeight: 700,
                                        fontFamily: "'Montserrat',sans-serif",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "6px",
                                        transition: "all 0.15s",
                                      }}
                                    >
                                      <Mail size={14} />
                                      <span>{sendingReplyId === enq.id ? "Sending Reply..." : "Send Reply"}</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* ── Modals ── */}
      {blogModal && (
        <BlogModal
          initial={blogModal === "new" ? null : blogModal}
          onSave={saveBlog}
          onClose={() => setBlogModal(null)}
          onUploadImage={handleUploadImage}
        />
      )}
      {projectModal && (
        <ProjectModal
          initial={projectModal === "new" ? null : projectModal}
          onSave={saveProject}
          onClose={() => setProjectModal(null)}
          onUploadImage={handleUploadImage}
        />
      )}
      {careerModal && (
        <CareerModal
          initial={careerModal === "new" ? null : careerModal}
          onSave={saveCareer}
          onClose={() => setCareerModal(null)}
        />
      )}
      {applicationModal && (
        <div className="admin-modal-overlay" style={{ position: "fixed", inset: 0, background: "rgba(11,27,61,0.65)", zIndex: 7000, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "40px 16px", overflowY: "auto", backdropFilter: "blur(2px)" }}>
          <div className="admin-modal-card" style={{ background: "#fff", borderRadius: "0px", width: "100%", maxWidth: "680px", boxShadow: "0 32px 80px rgba(0,0,0,0.22)", overflow: "hidden" }}>
            {/* Header */}
            <div style={{ background: MCT_NAVY, borderBottom: `3px solid ${MCT_BLUE}`, padding: "22px 26px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: 42, height: 42, borderRadius: "0px", background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <FileCheck size={22} color="#fff" />
                </div>
                <div>
                  <div style={{ color: "#fff", fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: "18px" }}>
                    {applicationModal.fullName}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.8)", fontSize: "12px", fontFamily: "'Source Sans 3',sans-serif" }}>
                    Applying for: <strong style={{ color: "#fff" }}>{applicationModal.applyingFor}</strong>
                  </div>
                </div>
              </div>
              <button onClick={() => setApplicationModal(null)} style={{ background: "rgba(255,255,255,0.15)", border: "none", borderRadius: "0px", padding: "8px", cursor: "pointer", color: "#fff", display: "flex" }}>
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="admin-modal-body" style={{ padding: "28px", display: "flex", flexDirection: "column", gap: "18px", maxHeight: "72vh", overflowY: "auto" }}>
              {/* Status Bar */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", background: "#f8fafc", padding: "12px 18px", borderRadius: "0px", border: "1px solid #e2e8f0" }}>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "#334155", fontFamily: "'Montserrat',sans-serif" }}>
                  Status: <span style={{ color: MCT_BLUE }}>{applicationModal.status || "New"}</span>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {["New", "Reviewing", "Shortlisted", "Interview Scheduled", "Hired", "Rejected"].map((st) => (
                    <button
                      key={st}
                      onClick={() => updateApplicationStatus(applicationModal, st)}
                      style={{
                        padding: "5px 12px",
                        borderRadius: "0px",
                        fontSize: "11px",
                        fontWeight: 700,
                        border: applicationModal.status === st ? `1px solid ${MCT_BLUE}` : "1px solid #cbd5e1",
                        background: applicationModal.status === st ? MCT_BLUE : "#fff",
                        color: applicationModal.status === st ? "#fff" : "#475569",
                        cursor: "pointer",
                        fontFamily: "'Source Sans 3',sans-serif",
                      }}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid 2-col info */}
              <div className="admin-modal-grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <div style={{ background: "#f9fafb", padding: "14px", borderRadius: "0px", border: "1px solid #f0f0f0" }}>
                  <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "#94a3b8", fontFamily: "'Montserrat',sans-serif", marginBottom: "4px" }}>Contact Details</div>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "#1e293b", fontFamily: "'Source Sans 3',sans-serif" }}>
                    <a href={`mailto:${applicationModal.email}`} style={{ color: MCT_BLUE, textDecoration: "none" }}>{applicationModal.email}</a>
                  </div>
                  <div style={{ fontSize: "13px", color: "#64748b", marginTop: "2px", fontFamily: "'Source Sans 3',sans-serif" }}>
                    {applicationModal.phone}
                  </div>
                  <div style={{ fontSize: "12px", color: "#64748b", marginTop: "2px", fontFamily: "'Source Sans 3',sans-serif" }}>
                    📍 {applicationModal.currentLocation || "Location N/A"}
                  </div>
                </div>

                <div style={{ background: "#f9fafb", padding: "14px", borderRadius: "0px", border: "1px solid #f0f0f0" }}>
                  <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "#94a3b8", fontFamily: "'Montserrat',sans-serif", marginBottom: "4px" }}>Experience & Notice</div>
                  <div style={{ fontSize: "13px", color: "#1e293b", fontFamily: "'Source Sans 3',sans-serif" }}>
                    Experience: <strong>{applicationModal.totalExperience || "—"}</strong>
                  </div>
                  <div style={{ fontSize: "13px", color: "#1e293b", marginTop: "2px", fontFamily: "'Source Sans 3',sans-serif" }}>
                    Notice Period: <strong>{applicationModal.noticePeriod || "—"}</strong>
                  </div>
                  <div style={{ fontSize: "12px", color: "#64748b", marginTop: "4px", fontFamily: "'Source Sans 3',sans-serif" }}>
                    CTC: {applicationModal.currentCtc ? `Cur: ${applicationModal.currentCtc}` : ""} {applicationModal.expectedCtc ? `| Exp: ${applicationModal.expectedCtc}` : ""}
                  </div>
                </div>
              </div>

              {/* Resume Info */}
              <div style={{ background: "#f8fafc", padding: "14px 18px", borderRadius: "0px", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
                <div>
                  <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "#94a3b8", fontFamily: "'Montserrat',sans-serif", marginBottom: "2px" }}>Uploaded Resume</div>
                  {(() => {
                    const { fileLabel, viewUrl, downloadUrl } = getResumeLinks(applicationModal.resumeFileName);
                    return (
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                        <div style={{ fontSize: "13px", fontWeight: 700, color: "#0f172a", fontFamily: "'Source Sans 3',sans-serif" }}>
                          📄 {fileLabel.startsWith("/api/") || fileLabel.startsWith("http") ? "Candidate CV" : fileLabel}
                        </div>
                        {viewUrl && (
                          <a
                            href={viewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "11px", fontWeight: 700, color: "#ffffff", background: "#3482b9", padding: "5px 10px", textDecoration: "none", fontFamily: "'Montserrat',sans-serif" }}
                          >
                            <Eye size={12} /> View CV
                          </a>
                        )}
                        {downloadUrl && (
                          <a
                            href={downloadUrl}
                            download
                            style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "11px", fontWeight: 700, color: "#ffffff", background: "#059669", padding: "5px 10px", textDecoration: "none", fontFamily: "'Montserrat',sans-serif" }}
                          >
                            <Download size={12} /> Download CV
                          </a>
                        )}
                        {!viewUrl && (
                          <span style={{ fontSize: "11px", color: "#64748b", fontStyle: "italic", fontFamily: "'Source Sans 3',sans-serif" }}>
                            (Legacy submission — new applications include direct CV download)
                          </span>
                        )}
                      </div>
                    );
                  })()}
                </div>
                <div style={{ fontSize: "11px", color: "#64748b", fontFamily: "'Source Sans 3',sans-serif" }}>
                  Applied: {formatDate(applicationModal.submittedAt)}
                </div>
              </div>

              {/* Cover note */}
              {applicationModal.coverNote && (
                <div style={{ background: "#fff", padding: "16px", borderRadius: "0px", border: "1px solid #e2e8f0" }}>
                  <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "#94a3b8", fontFamily: "'Montserrat',sans-serif", marginBottom: "6px" }}>Cover Note from Applicant</div>
                  <div style={{ fontSize: "13px", color: "#334155", lineHeight: 1.6, fontFamily: "'Source Sans 3',sans-serif", whiteSpace: "pre-wrap" }}>
                    {applicationModal.coverNote}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div style={{ padding: "16px 28px", borderTop: "1px solid #f1f5f9", background: "#f8fafc", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <button
                onClick={() => setConfirmDelete({ entity: "applications", key: applicationModal.id, label: `${applicationModal.fullName} (${applicationModal.applyingFor})` })}
                style={{ padding: "8px 16px", borderRadius: "0px", border: `1px solid ${MCT_RED}30`, background: "#fff", color: MCT_RED, cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "13px" }}
              >
                Delete Application
              </button>
              <button onClick={() => setApplicationModal(null)} style={{ padding: "8px 22px", borderRadius: "0px", border: "none", background: MCT_BLUE, color: "#fff", cursor: "pointer", fontFamily: "'Source Sans 3',sans-serif", fontWeight: 700, fontSize: "13px" }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {confirmDelete && (
        <ConfirmDialog
          message={`Delete "${confirmDelete.label}"? This cannot be undone.`}
          onConfirm={async () => {
            if (confirmDelete.entity === "blogs") await deleteBlog(confirmDelete.key);
            if (confirmDelete.entity === "projects") await deleteProject(confirmDelete.key);
            if (confirmDelete.entity === "careers") await deleteCareer(confirmDelete.key);
            if (confirmDelete.entity === "applications") await deleteApplication(confirmDelete.key);
            if (confirmDelete.entity === "comments") await deleteComment(confirmDelete.key);
            if (confirmDelete.entity === "subscribers") await deleteSubscriber(confirmDelete.key);
            setConfirmDelete(null);
          }}
          onCancel={() => setConfirmDelete(null)}
        />
      )}

      {/* ── Toast ── */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes slideUp { from { transform: translateY(12px); opacity:0; } to { transform: translateY(0); opacity:1; } }
        @keyframes fadeInScale { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }

        /* Sleek Executive Glass & Elevation */
        .admin-page-content {
          animation: slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .admin-stats-card {
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease, border-color 0.2s ease !important;
        }
        .admin-stats-card:hover {
          transform: translateY(-3px) !important;
          box-shadow: 0 12px 24px -8px rgba(52, 130, 185, 0.12), 0 4px 6px -2px rgba(0, 0, 0, 0.04) !important;
          border-color: rgba(52, 130, 185, 0.35) !important;
        }

        /* Sidebar Navbar Item States (matching website mobile nav) */
        .admin-nav-item {
          background-color: #ffffff;
          color: #374151;
        }
        .admin-nav-item .admin-nav-icon {
          color: #64748b;
        }
        .admin-nav-item:hover:not(.active) {
          background-color: #f9fafb;
          color: #3482b9;
        }
        .admin-nav-item:hover:not(.active) .admin-nav-icon {
          color: #3482b9;
        }
        .admin-nav-item.active {
          background-color: #f0f9ff;
          color: #3482b9;
        }
        .admin-nav-item.active .admin-nav-icon {
          color: #3482b9;
        }

        /* Table Row Interactive Elevation */
        .admin-table-container table tbody tr {
          transition: background-color 0.15s ease, transform 0.15s ease !important;
        }
        .admin-table-container table tbody tr:hover {
          background-color: #f8fafc !important;
        }

        /* Modern Crisp Scrollbar */
        .admin-table-container::-webkit-scrollbar {
          height: 6px;
        }
        .admin-table-container::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        .admin-table-container::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 0px;
        }
        .admin-table-container::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        * { box-sizing: border-box; }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
          .admin-sidebar {
            position: fixed !important;
            top: 0 !important;
            bottom: 0 !important;
            left: 0 !important;
            height: 100vh !important;
            z-index: 1000 !important;
            box-shadow: 0 0 30px rgba(0,0,0,0.3) !important;
          }
          .admin-sidebar.collapsed {
            transform: translateX(-100%) !important;
            width: 240px !important;
          }
          .admin-sidebar.open {
            transform: translateX(0) !important;
            width: 260px !important;
          }
          .admin-sidebar-backdrop {
            display: block !important;
          }
          .admin-mobile-close-btn {
            display: flex !important;
          }
          .admin-stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .admin-two-col-grid {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 768px) {
          .admin-header {
            padding: 10px 16px !important;
            height: auto !important;
            min-height: 56px !important;
            flex-wrap: wrap !important;
            gap: 10px !important;
          }
          .admin-search-box {
            width: 100% !important;
            order: 10;
          }
        }

        @media (max-width: 640px) {
          .admin-header {
            padding: 10px 14px !important;
          }
          .admin-page-content {
            padding: 14px !important;
          }
          .admin-stats-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
          .admin-login-card {
            max-width: 100% !important;
            border-radius: 0px !important;
          }
          .admin-login-body {
            padding: 24px 20px 28px !important;
          }
          .admin-modal-overlay {
            padding: 12px 8px !important;
          }
          .admin-modal-card {
            border-radius: 0px !important;
          }
          .admin-modal-body {
            padding: 18px 16px !important;
          }
          .admin-modal-grid-2,
          .admin-modal-grid-3,
          .admin-modal-grid-4 {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </div>
  );
}
