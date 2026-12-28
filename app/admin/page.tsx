"use client";

import { useState, useEffect, useCallback } from "react";
import type { Dispatch, SetStateAction } from "react";
import Link from "next/link";
import {
  MessageSquare, Users, Star,
  BookOpen, ShoppingBag, Lock, LogOut, Upload, Shield, Activity,
  ArrowRight, Trash2, Plus, Mail, CheckCircle, Pencil, Clock, Loader2, Save, X
} from "lucide-react";


type AdminPayment = {
  status?: string;
  [key: string]: unknown;
};

type AdminDetails = {
  title?: string;
  description?: string;
};

type AdminClient = {
  fullName?: string;
  name?: string;
  email?: string;
  [key: string]: unknown;
};

type AdminService = {
  title?: string;
  name?: string;
  [key: string]: unknown;
};

type AdminRecord = {
  [key: string]: unknown;
  id: string;
  name?: string;
  author?: string;
  client?: string | AdminClient;
  clientName?: string;
  customerName?: string;
  fullName?: string;
  email?: string;
  clientEmail?: string;
  contact?: string;
  message?: string;
  content?: string;
  text?: string;
  comment?: string;
  sourceCollection?: string;
  status?: string;
  stage?: string;
  value?: string | number | null;
  notes?: string;
  title?: string | { title?: string };
  slug?: string;
  image?: string;
  coverImage?: string;
  category?: string;
  description?: string | AdminDetails;
  excerpt?: string;
  published?: boolean;
  tags?: string[] | string;
  techStack?: string;
  liveUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  challenge?: string;
  solution?: string;
  result?: string;
  company?: string;
  project?: string;
  rating?: number;
  approved?: boolean;
  createdAt?: string | number | { seconds: number };
  date?: string | number | { seconds: number };
  timestamp?: string | number | { seconds: number };
  orderId?: string;
  currency?: string;
  total?: number | string;
  totalAmount?: number | string;
  amount?: number | string;
  price?: number | string;
  packagePrice?: number | string;
  paymentStatus?: string;
  payment?: AdminPayment | string | null;
  projectDetails?: string | AdminDetails;
  serviceTitle?: string;
  service?: string | AdminService;
  serviceId?: string | AdminService;
  milestone?: string | AdminDetails;
};

type AdminCollection = {
  collection: string;
  records?: AdminRecord[];
};

const getErrorMessage = (error: unknown, fallback: string): string =>
  error instanceof Error ? error.message : fallback;

function sanitizeVal(val: unknown): string {
  if (val === null || val === undefined) return "";

  if (val instanceof Date) {
    return val.toLocaleString();
  }

  if (Array.isArray(val)) {
    return val.map(sanitizeVal).join(", ");
  }

  if (typeof val === "object") {
    const record = val as Record<string, unknown>;

    if (
      typeof record.seconds === "number" &&
      typeof record.nanoseconds === "number"
    ) {
      return new Date(
        record.seconds * 1000 + record.nanoseconds / 1000000
      ).toLocaleString();
    }

    return String(
      record.title ??
      record.description ??
      record.name ??
      record.fullName ??
      JSON.stringify(val)
    );
  }

  return String(val);
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("messages");
  const [blogView, setBlogView] = useState<"blogs" | "projects">("blogs");
  const [, setUploading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);

  // Forms Visibility State
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);

  // Blog Form Fields
  const [blogTitle, setBlogTitle] = useState("");
  const [blogSlug, setBlogSlug] = useState("");
  const [blogImageUrl, setBlogImageUrl] = useState("");
  const [blogTags, setBlogTags] = useState("");
  const [blogExcerpt, setBlogExcerpt] = useState("");
  const [blogContent, setBlogContent] = useState("");
  const [blogSeoTitle, setBlogSeoTitle] = useState("");
  const [blogSeoDescription, setBlogSeoDescription] = useState("");
  const [publishImmediately, setPublishImmediately] = useState(true);

  // Project / Case Study Form Fields
  const [projTitle, setProjTitle] = useState("");
  const [projCategory, setProjCategory] = useState("");
  const [projDesc, setProjDesc] = useState("");
  const [projImage, setProjImage] = useState("");
  const [projStatus, setProjStatus] = useState("Live");
  const [projDemo, setProjDemo] = useState("");
  const [projGithub, setProjGithub] = useState("");
  const [projTech, setProjTech] = useState("");
  const [projChallenge, setProjChallenge] = useState("");
  const [projSolution, setProjSolution] = useState("");
  const [projResult, setProjResult] = useState("");
  const [projArchitecture, setProjArchitecture] = useState("");
  const [availability, setAvailability] = useState({ available: true, label: "Available for projects" });
  const [savingAvailability, setSavingAvailability] = useState(false);
  const [availabilityMessage, setAvailabilityMessage] = useState("");

  // Firebase Firestore Data Collections State
  const [messages, setMessages] = useState<AdminRecord[]>([]);
  const [crmLeads, setCrmLeads] = useState<AdminRecord[]>([]);
  const [crmOrders, setCrmOrders] = useState<AdminRecord[]>([]);
  const [showCrmForm, setShowCrmForm] = useState(false);
  const [editingCrmId, setEditingCrmId] = useState<string | null>(null);
  const [savingCrmLead, setSavingCrmLead] = useState(false);
  const [crmActionError, setCrmActionError] = useState("");
  const [crmForm, setCrmForm] = useState({
    client: "",
    email: "",
    stage: "New",
    value: "",
    notes: ""
  });
  const [projects, setProjects] = useState<AdminRecord[]>([]);
  const [reviewsList, setReviewsList] = useState<AdminRecord[]>([]);
  const [blogs, setBlogs] = useState<AdminRecord[]>([]);
  const [orders, setOrders] = useState<AdminRecord[]>([]);
  const [orderFilter, setOrderFilter] = useState("All Orders");
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);
  const [orderActionError, setOrderActionError] = useState("");
  const [proposalClient, setProposalClient] = useState("");
  const [proposalService, setProposalService] = useState("");
  const [proposalDetails, setProposalDetails] = useState("");
  const [proposalOutput, setProposalOutput] = useState("");
  const [generatingProposal, setGeneratingProposal] = useState(false);
  const [proposalError, setProposalError] = useState("");




  const fetchAllFirebaseData = useCallback(async () => {
    setLoadingData(true);

    try {
      const response = await fetch("/api/admin/data", {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin"
      });

      if (!response.ok) {
        throw new Error(`Admin data request failed: ${response.status}`);
      }

      const payload: { collections?: AdminCollection[] } = await response.json();
      const collections = new Map<string, AdminRecord[]>(
        (payload.collections || []).map((item) => [
          item.collection,
          item.records || []
        ])
      );

      const getRecords = (name: string): AdminRecord[] =>
        collections.get(name) || [];

      const savedAvailability = getRecords("site_settings").find((record) => record.id === "availability");
      if (savedAvailability) {
        setAvailability({
          available: savedAvailability.available === true,
          label: sanitizeVal(savedAvailability.label) || "Available for projects",
        });
      }

      // 1. Messages and legacy message collections
      const msgDocs = [
        ...getRecords("messages"),
        ...getRecords("contacts"),
        ...getRecords("inquiries")
      ];

      setMessages(msgDocs.map((dat: AdminRecord) => ({
        ...dat,
        name: sanitizeVal(dat.name || dat.client || dat.fullName),
        message: sanitizeVal(dat.message || dat.content || dat.text)
      })));

      // 2. CRM Leads
      setCrmLeads(getRecords("crm_leads").map((dat: AdminRecord) => ({
        ...dat,
        client: sanitizeVal(dat.client),
        stage: sanitizeVal(dat.stage)
      })));

      // Preserve original order records for read-only CRM order leads
      setCrmOrders(getRecords("orders"));

      // 3. Projects and Case Studies
      setProjects(getRecords("projects").map((dat: AdminRecord) => ({
        ...dat,
        title: sanitizeVal(dat.title),
        description: sanitizeVal(dat.description)
      })));

      // 4. Reviews
      setReviewsList(getRecords("reviews").map((dat: AdminRecord) => ({
        ...dat,
        name: sanitizeVal(dat.name || dat.author || dat.clientName || dat.fullName),
        author: sanitizeVal(dat.name || dat.author || dat.clientName || dat.fullName),
        company: sanitizeVal(dat.company),
        project: sanitizeVal(dat.project),
        comment: sanitizeVal(dat.comment),
        rating: Number(dat.rating) || 0,
        approved: dat.approved === true,
        createdAt: sanitizeVal(dat.createdAt)
      })));

      // 5. Blogs
      setBlogs(getRecords("blogs").map((dat: AdminRecord) => ({
        ...dat,
        title: sanitizeVal(dat.title),
        excerpt: sanitizeVal(dat.excerpt),
        content: sanitizeVal(dat.content),
        createdAt: sanitizeVal(dat.createdAt),
        tags: Array.isArray(dat.tags)
          ? dat.tags.map(sanitizeVal)
          : typeof dat.tags === "string"
            ? dat.tags.split(",")
            : []
      })));

      // 6. Orders - preserve original Firestore fields and nested objects
      const orderRecords = getRecords("orders");
      setOrders(orderRecords);
      setCrmOrders(orderRecords);

    } catch (err) {
        alert("Could not load admin data. Please check your session and try again.");
    } finally {
      setLoadingData(false);
    }
  }, []);
  useEffect(() => {
    let active = true;

    const checkSession = async () => {
      try {
        const response = await fetch("/api/admin/session", {
          cache: "no-store",
        });
        const result = await response.json();

        if (active && result.authenticated) {
          setIsAuthenticated(true);
          await fetchAllFirebaseData();
        }
      } catch (error) {
          } finally {
        if (active) setCheckingSession(false);
      }
    };

    checkSession();

    return () => {
      active = false;
    };
  }, [fetchAllFirebaseData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ email: adminEmail, password: adminPassword }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setLoginError(result.error || "Unable to sign in with this account.");
        return;
      }

      setAdminPassword("");
      setIsAuthenticated(true);
      await fetchAllFirebaseData();
    } catch (error) {
        setLoginError("Login service is unavailable. Please try again.");
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch (error) {
    } finally {
      setAdminPassword("");
      setIsAuthenticated(false);
    }
  };

  const handleCloudinaryUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: "blog" | "project") => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]).has(file.type) || file.size > 10_000_000) {
      alert("Choose a JPEG, PNG, WebP, or GIF image smaller than 10 MB.");
      e.target.value = "";
      return;
    }

    setUploading(true);
    try {
      const configResponse = await fetch(`/api/cloudinary-signature?folder=${type}`, {
        cache: "no-store",
        credentials: "same-origin",
      });
      const config = await configResponse.json() as {
        cloudName?: string;
        apiKey?: string;
        uploadPreset?: string;
        folder?: string;
        error?: string;
      };
      if (!configResponse.ok || !config.cloudName || !config.apiKey || !config.uploadPreset || !config.folder) {
        throw new Error(config.error || "Signed image uploads are not configured.");
      }

      const timestamp = Math.floor(Date.now() / 1_000).toString();
      const paramsToSign = {
        folder: config.folder,
        timestamp,
        upload_preset: config.uploadPreset,
      };
      const signatureResponse = await fetch("/api/cloudinary-signature", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder: type, paramsToSign }),
      });
      const signatureData = await signatureResponse.json() as { signature?: string; error?: string };
      if (!signatureResponse.ok || typeof signatureData.signature !== "string") {
        throw new Error(signatureData.error || "Could not sign this upload.");
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", config.apiKey);
      formData.append("folder", config.folder);
      formData.append("timestamp", timestamp);
      formData.append("upload_preset", config.uploadPreset);
      formData.append("signature", signatureData.signature);

      const uploadResponse = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/image/upload`, {
        method: "POST",
        body: formData,
      });
      const uploadData = await uploadResponse.json() as { secure_url?: string };
      if (!uploadResponse.ok || typeof uploadData.secure_url !== "string" || new URL(uploadData.secure_url).protocol !== "https:") {
        throw new Error("Cloudinary rejected the image upload.");
      }

      if (type === "blog") setBlogImageUrl(uploadData.secure_url);
      if (type === "project") setProjImage(uploadData.secure_url);
      alert("Image successfully uploaded to Cloudinary!");
    } catch (error) {
      alert(error instanceof Error ? error.message : "Image upload failed.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  // Reset Blog Form
  const resetBlogForm = () => {
    setEditingBlogId(null);
    setBlogTitle("");
    setBlogSlug("");
    setBlogImageUrl("");
    setBlogTags("");
    setBlogExcerpt("");
    setBlogContent("");
    setBlogSeoTitle("");
    setBlogSeoDescription("");
    setPublishImmediately(true);
    setShowBlogForm(false);
  };

  // Load an existing Blog into the editor
  const startEditBlog = (blog: AdminRecord) => {
    setEditingBlogId(blog.id);
    setBlogTitle(sanitizeVal(blog.title));
    setBlogSlug(sanitizeVal(blog.slug));
    setBlogImageUrl(sanitizeVal(blog.image || blog.coverImage));
    setBlogTags(Array.isArray(blog.tags) ? blog.tags.join(", ") : sanitizeVal(blog.tags));
    setBlogExcerpt(sanitizeVal(blog.excerpt));
    setBlogContent(sanitizeVal(blog.content));
    setBlogSeoTitle(sanitizeVal(blog.seoTitle));
    setBlogSeoDescription(sanitizeVal(blog.seoDescription));
    setPublishImmediately(blog.published === true);
    setShowBlogForm(true);
    setBlogView("blogs");
  };

  // Create or update a Blog in Firestore
  const handlePublishBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle.trim() || !blogContent.trim()) {
      alert("Please provide Blog Title and Content.");
      return;
    }

    try {
      const blogData = {
        title: blogTitle.trim(),
        slug: blogSlug.trim() || blogTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        image: blogImageUrl,
        tags: blogTags.split(",").map((tag) => tag.trim()).filter(Boolean),
        excerpt: blogExcerpt,
        content: blogContent,
        seoTitle: blogSeoTitle.trim(),
        seoDescription: blogSeoDescription.trim(),
        published: publishImmediately
      };

      const response = await fetch("/api/admin/data", {
        method: editingBlogId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          collection: "blogs",
          ...(editingBlogId ? { id: editingBlogId } : {}),
          data: {
            ...blogData,
            ...(!editingBlogId ? { createdAt: new Date().toISOString() } : {})
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Blog save failed: ${response.status}`);
      }

      const result = await response.json();

      if (editingBlogId) {
        setBlogs((current) => current.map((blog) =>
          blog.id === editingBlogId ? { ...blog, ...blogData } : blog
        ));
        alert("Blog post updated successfully!");
      } else {
        setBlogs((current) => [{ id: result.id, ...blogData, createdAt: new Date().toISOString() }, ...current]);
        alert("Blog post saved to Firebase Firestore successfully!");
      }

      resetBlogForm();
    } catch (err) {
        alert("Error saving blog to Firestore.");
    }
  };

  // Reset Case Study Form
  const resetProjectForm = () => {
    setEditingProjectId(null);
    setProjTitle("");
    setProjCategory("");
    setProjDesc("");
    setProjImage("");
    setProjStatus("Live");
    setProjDemo("");
    setProjGithub("");
    setProjTech("");
    setProjChallenge("");
    setProjSolution("");
    setProjResult("");
    setProjArchitecture("");
    setShowProjectForm(false);
  };

  // Load an existing Case Study into the editor
  const startEditProject = (project: AdminRecord) => {
    setEditingProjectId(project.id);
    setProjTitle(sanitizeVal(project.title));
    setProjCategory(sanitizeVal(project.category));
    setProjDesc(sanitizeVal(project.description));
    setProjImage(sanitizeVal(project.image));
    setProjStatus(sanitizeVal(project.status) || "Live");
    setProjDemo(sanitizeVal(project.liveUrl || project.demoUrl));
    setProjGithub(sanitizeVal(project.githubUrl));
    setProjTech(Array.isArray(project.tags) ? project.tags.join(", ") : sanitizeVal(project.tags || project.techStack));
    setProjChallenge(sanitizeVal(project.challenge));
    setProjSolution(sanitizeVal(project.solution));
    setProjResult(sanitizeVal(project.result));
    setProjArchitecture(sanitizeVal(project.architecture));
    setShowProjectForm(true);
    setBlogView("projects");
  };

  // Create or update a Case Study in Firestore
  const handlePublishProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim()) {
      alert("Please provide Project Title.");
      return;
    }

    try {
      const existingProject = editingProjectId
        ? projects.find((project) => project.id === editingProjectId)
        : undefined;

      const slugifyProjectTitle = (value: string) =>
        value
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");

      // Preserve an existing public URL when editing a project.
      const projectSlug = existingProject
        ? (
            sanitizeVal(existingProject.slug) ||
            slugifyProjectTitle(sanitizeVal(existingProject.title))
          )
        : slugifyProjectTitle(projTitle);

      const projectData = {
        title: projTitle.trim(),
        slug: projectSlug,
        category: projCategory,
        description: projDesc,
        image: projImage || "https://res.cloudinary.com/demo/image/upload/sample.jpg",
        status: projStatus,
        liveUrl: projDemo,
        githubUrl: projGithub,
        tags: projTech.split(",").map((tag) => tag.trim()).filter(Boolean),
        challenge: projChallenge,
        solution: projSolution,
        result: projResult,
        architecture: projArchitecture
      };

      const response = await fetch("/api/admin/data", {
        method: editingProjectId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          collection: "projects",
          ...(editingProjectId ? { id: editingProjectId } : {}),
          data: {
            ...projectData,
            ...(!editingProjectId ? { createdAt: new Date().toISOString() } : {})
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Project save failed: ${response.status}`);
      }

      const result = await response.json();

      if (editingProjectId) {
        setProjects((current) => current.map((project) =>
          project.id === editingProjectId ? { ...project, ...projectData } : project
        ));
        alert("Case Study updated successfully!");
      } else {
        setProjects((current) => [{ id: result.id, ...projectData, createdAt: new Date().toISOString() }, ...current]);
        alert("Case Study saved to Firebase Firestore!");
      }

      resetProjectForm();
    } catch (err) {
        alert("Error saving Case Study.");
    }
  };

  // CRM manual lead form helpers
  const resetCrmForm = () => {
    setCrmForm({
      client: "",
      email: "",
      stage: "New",
      value: "",
      notes: ""
    });
    setEditingCrmId(null);
    setShowCrmForm(false);
    setCrmActionError("");
  };

  const startEditCrmLead = (lead: AdminRecord) => {
    setCrmForm({
      client: sanitizeVal(lead.client || lead.clientName || lead.name),
      email: sanitizeVal(lead.email),
      stage: sanitizeVal(lead.stage) || "New",
      value: lead.value === undefined || lead.value === null
        ? ""
        : String(lead.value),
      notes: sanitizeVal(lead.notes)
    });
    setEditingCrmId(lead.id);
    setShowCrmForm(true);
    setCrmActionError("");
  };

  const handleSaveCrmLead = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSavingCrmLead(true);
    setCrmActionError("");

    try {
      const data = {
        client: crmForm.client.trim(),
        email: crmForm.email.trim(),
        stage: crmForm.stage,
        value: crmForm.value.trim(),
        notes: crmForm.notes.trim()
      };

      const response = await fetch("/api/admin/data", {
        method: editingCrmId ? "PATCH" : "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          editingCrmId
            ? { collection: "crm_leads", id: editingCrmId, data }
            : { collection: "crm_leads", data }
        )
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Could not save CRM lead.");
      }

      if (editingCrmId) {
        setCrmLeads((current) =>
          current.map((lead) =>
            lead.id === editingCrmId ? { ...lead, ...data } : lead
          )
        );
      } else {
        setCrmLeads((current) => [
          {
            id: result.id,
            ...data,
            createdAt: new Date().toISOString()
          },
          ...current
        ]);
      }

      resetCrmForm();
    } catch (err: unknown) {
        setCrmActionError(getErrorMessage(err, "Could not save CRM lead."));
    } finally {
      setSavingCrmLead(false);
    }
  };

  const saveAvailability = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSavingAvailability(true);
    setAvailabilityMessage("");
    try {
      const response = await fetch("/api/admin/data", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ collection: "site_settings", id: "availability", data: availability }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Could not save availability.");
      setAvailabilityMessage("Availability updated.");
    } catch (error) {
      setAvailabilityMessage(getErrorMessage(error, "Could not save availability."));
    } finally {
      setSavingAvailability(false);
    }
  };

  // Toggle message read status in its original collection
  const markMessageRead = async (message: AdminRecord) => {
    const sourceCollection = message.sourceCollection || "messages";
    const nextStatus = message.status === "Read" ? "New" : "Read";

    try {
      const response = await fetch("/api/admin/data", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          collection: sourceCollection,
          id: message.id,
          status: nextStatus
        })
      });

      if (!response.ok) {
        throw new Error(`Message update failed: ${response.status}`);
      }

      setMessages((previous: AdminRecord[]) =>
        previous.map((item) =>
          item.id === message.id &&
          item.sourceCollection === sourceCollection
            ? { ...item, status: nextStatus }
            : item
        )
      );
    } catch (err) {
    alert("Could not update message status. Please try again.");
    }
  };
  // Delete from Firebase
  const deleteItem = async <T extends AdminRecord>(colName: string, id: string, list: T[], setList: Dispatch<SetStateAction<T[]>>) => {
    if (confirm("Permanently delete this record from Firebase?")) {
      try {
        const response = await fetch("/api/admin/data", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({
            collection: colName,
            id
          })
        });

        if (!response.ok) {
          throw new Error(`Delete failed: ${response.status}`);
        }

        setList(list.filter(item => item.id !== id));
      } catch (err) {
            alert("Could not delete this record. Please try again.");
      }
    }
  };

  // Update order status or payment status through the authenticated admin API
  const updateAdminOrder = async (
    order: AdminRecord,
    updates: { status?: string; paymentStatus?: string }
  ) => {
    setUpdatingOrderId(order.id);
    setOrderActionError("");

    try {
      const response = await fetch("/api/admin/data", {
        method: "PATCH",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          collection: "orders",
          id: order.id,
          ...updates
        })
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Order update failed.");
      }

      setOrders((previous: AdminRecord[]) =>
        previous.map((item) =>
          item.id === order.id
            ? {
                ...item,
                ...(updates.status ? { status: updates.status } : {}),
                ...(updates.paymentStatus
                  ? {
                      payment: {
                        ...(typeof item.payment === "object" && item.payment !== null ? item.payment : {}),
                        status: updates.paymentStatus
                      }
                    }
                  : {})
              }
            : item
        )
      );

      setCrmOrders((previous: AdminRecord[]) =>
        previous.map((item) =>
          item.id === order.id
            ? {
                ...item,
                ...(updates.status ? { status: updates.status } : {}),
                ...(updates.paymentStatus
                  ? {
                      payment: {
                        ...(typeof item.payment === "object" && item.payment !== null ? item.payment : {}),
                        status: updates.paymentStatus
                      }
                    }
                  : {})
            }
            : item
        )
      );
    } catch (error: unknown) {
        setOrderActionError(getErrorMessage(error, "Could not update order."));
    } finally {
      setUpdatingOrderId(null);
    }
  };

  // Generate an AI proposal using the existing AI assistant API
  const generateAdminProposal = async () => {
    if (!proposalService.trim() || !proposalDetails.trim()) {
      setProposalError("Please enter a service title and project requirements.");
      return;
    }

    setGeneratingProposal(true);
    setProposalError("");
    setProposalOutput("");

    try {
      const response = await fetch("/api/ai-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          action: "proposal",
          clientName: proposalClient.trim() || "Client",
          serviceTitle: proposalService.trim(),
          projectDetails: proposalDetails.trim()
        })
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Proposal generation failed.");
      }

      setProposalOutput(result.result || "");
    } catch (error: unknown) {
        setProposalError(getErrorMessage(error, "Could not generate proposal."));
    } finally {
      setGeneratingProposal(false);
    }
  };

  const handleReviewApproval = async (id: string, approved: boolean) => {
    try {
      const response = await fetch("/api/admin/data", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          collection: "reviews",
          id,
          approved
        })
      });

      if (!response.ok) {
        throw new Error(`Review update failed: ${response.status}`);
      }

      setReviewsList((previous: AdminRecord[]) =>
        previous.map((review) =>
          review.id === id ? { ...review, approved } : review
        )
      );

      alert(approved ? "Review approved successfully." : "Review approval removed.");
    } catch (err) {
        alert("Could not update review approval. Please try again.");
    }
  };

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-400">
        Verifying admin session...
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 font-sans">
        <form onSubmit={handleLogin} className="bg-slate-900 border border-slate-800 p-8 rounded-2xl max-w-md w-full space-y-5 shadow-2xl">
          <div className="flex justify-center">
            <div className="p-3 bg-blue-600/10 rounded-2xl text-blue-400 border border-blue-500/20">
              <Lock className="w-8 h-8" />
            </div>
          </div>
          <div className="text-center space-y-1">
            <h2 className="text-xl font-bold text-white">Private Admin Console</h2>
            <p className="text-xs text-slate-400">Sign in with the verified administrator account</p>
          </div>
          <label className="sr-only" htmlFor="admin-email">Administrator email</label>
          <input
            id="admin-email"
            type="email"
            autoComplete="username"
            placeholder="Administrator email"
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500"
            required
          />
          <label className="sr-only" htmlFor="admin-password">Password</label>
          <input
            id="admin-password"
            type="password"
            autoComplete="current-password"
            placeholder="Account password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-blue-500"
            required
          />
          {loginError && <p role="alert" className="text-sm text-red-400">{loginError}</p>}
          <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold text-sm">
            Sign in securely
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 space-y-8 max-w-7xl mx-auto font-sans">

      {/* Top Banner Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-gradient-to-r from-blue-950/40 to-slate-900/80 border border-blue-500/30 p-6 space-y-4">
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-blue-500/20 text-blue-400 uppercase">AI Business Suite</span>
          <h2 className="text-xl font-extrabold text-white">Business Intelligence Suite</h2>
          <Link href="/admin/intelligence" className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold inline-flex items-center gap-2">
            Open AI Suite <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="rounded-2xl bg-gradient-to-r from-emerald-950/30 to-slate-900/80 border border-emerald-500/30 p-6 space-y-4">
          <span className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-400 uppercase">DevOps & Security</span>
          <h2 className="text-xl font-extrabold text-white">System Status & Firewall</h2>
          <div className="flex gap-2">
            <Link href="/admin/security" className="px-3.5 py-2 rounded-xl bg-cyan-600 text-white text-xs font-semibold flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5" /> Security
            </Link>
            <Link href="/status" className="px-3.5 py-2 rounded-xl bg-slate-900 text-slate-300 text-xs border border-slate-800 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-emerald-400" /> /status
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-900 pt-6">
        <div>
          <span className="text-[10px] font-semibold px-2.5 py-1 rounded-md bg-slate-900 text-slate-400 border border-slate-800">
            Firebase Firestore Connected
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white mt-2">Admin Master Control</h1>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/blogs" className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold">Blog library</Link>
          <Link href="/admin/services" className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold">Services</Link>
          <Link href="/admin/orders" className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold">Bookings</Link>
          <button type="button" onClick={() => setActiveTab("availability")} className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold">Availability</button>
          <Link href="/" className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs font-semibold">Back to Website</Link>
          <button onClick={handleLogout} className="px-4 py-2 rounded-xl bg-red-600/10 text-red-400 border border-red-500/20 text-xs font-semibold flex items-center gap-2">
            <LogOut className="w-3.5 h-3.5" /> Logout
          </button>
        </div>
      </div>

      {/* Operations Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-900 pb-4">
        {[
          { id: "messages", label: `Messages (${messages.length})`, icon: MessageSquare },
          { id: "crm", label: `Mini CRM (${crmLeads.length})`, icon: Users },

          { id: "reviews", label: `Reviews (${reviewsList.length})`, icon: Star },
          { id: "blogs", label: `Blogs (${blogs.length + projects.length})`, icon: BookOpen },
          { id: "orders", label: `Bookings (${orders.length})`, icon: ShoppingBag },
          { id: "availability", label: "Availability", icon: Clock },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" : "bg-slate-900 text-slate-400 border border-slate-800/60"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {loadingData && <div className="text-xs text-blue-400 animate-pulse">Syncing real-time records from Firebase Firestore...</div>}

      {/* Dynamic Module Panels */}
      <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-6 min-h-[350px]">
        {activeTab === "availability" && (
          <form onSubmit={saveAvailability} className="mx-auto max-w-2xl space-y-6">
            <div>
              <h3 className="text-base font-bold text-white">Public availability</h3>
              <p className="mt-1 text-sm text-slate-400">This status appears in the site header. The Karachi clock updates automatically.</p>
            </div>
            <label className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-200">
              <input type="checkbox" checked={availability.available} onChange={(event) => setAvailability((current) => ({ ...current, available: event.target.checked }))} className="h-4 w-4 accent-blue-500" />
              Accepting new projects
            </label>
            <label className="block space-y-2 text-sm text-slate-300">
              <span>Badge text</span>
              <input type="text" maxLength={80} required value={availability.label} onChange={(event) => setAvailability((current) => ({ ...current, label: event.target.value }))} className="w-full rounded-xl border border-slate-800 bg-slate-950 p-3 text-white" />
            </label>
            {availabilityMessage && <p role="status" className="text-sm text-slate-300">{availabilityMessage}</p>}
            <button type="submit" disabled={savingAvailability} className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-50">{savingAvailability ? "Saving…" : "Save availability"}</button>
          </form>
        )}

        {/* MESSAGES */}
        {activeTab === "messages" && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white">Messages & Inbox</h3>
            {messages.length === 0 ? (
              <p className="text-xs text-slate-400">No messages received yet.</p>
            ) : (
              <div className="grid gap-3">
                {messages.map((m) => (
                <div
                  key={`${m.sourceCollection || "messages"}-${m.id}`}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-white text-sm">
                        {typeof m.name === "object" ? JSON.stringify(m.name) : (m.name || "Client")}
                      </span>
                      <span className="text-xs text-blue-400 break-all">
                        ({m.email})
                      </span>
                      <span className={`text-[10px] px-2 py-1 rounded-full ${
                        m.status === "Read"
                          ? "bg-slate-800 text-slate-400"
                          : "bg-emerald-950 text-emerald-400"
                      }`}>
                        {m.status === "Read" ? "Read" : "New"}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 mt-2 whitespace-pre-wrap break-words">
                      {m.message}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <a
                      href={`mailto:${m.email || ""}?subject=${encodeURIComponent("Re: Your Portfolio Inquiry")}`}
                      className="px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium flex items-center gap-2"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Reply
                    </a>

                    <button
                      type="button"
                      onClick={() => markMessageRead(m)}
                      className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium flex items-center gap-2"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      {m.status === "Read" ? "Mark Unread" : "Mark Read"}
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteItem(m.sourceCollection || "messages", m.id, messages, setMessages)}
                      className="p-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20"
                      title="Delete message"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
              </div>
            )}
          </div>
        )}

        {/* BLOGS MANAGEMENT */}
        {activeTab === "blogs" && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
              <button
                type="button"
                onClick={() => setBlogView("blogs")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  blogView === "blogs"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-950 text-slate-400 border border-slate-800"
                }`}
              >
                Blogs ({blogs.length})
              </button>
              <button
                type="button"
                onClick={() => setBlogView("projects")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                  blogView === "projects"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-950 text-slate-400 border border-slate-800"
                }`}
              >
                Case Studies ({projects.length})
              </button>
            </div>

            {blogView === "blogs" && (
              <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold text-white">Blog Management</h3>
                <p className="text-xs text-slate-400">Create, manage, and publish articles directly to Firestore.</p>
              </div>
              <button onClick={() => showBlogForm ? resetBlogForm() : setShowBlogForm(true)} className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5" /> {showBlogForm ? "Close Form" : "Create Blog"}
              </button>
            </div>

            {showBlogForm && (
              <form onSubmit={handlePublishBlog} className="p-5 bg-slate-950 border border-blue-500/30 rounded-2xl space-y-4 text-xs">
                <h4 className="font-bold text-blue-400 text-sm">{editingBlogId ? "Edit Blog Post" : "New Blog Post"}</h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input type="text" placeholder="Blog Title" value={blogTitle} onChange={(e) => setBlogTitle(e.target.value)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-white" />
                  <input type="text" placeholder="URL Slug (e.g. building-web-apps-2026)" value={blogSlug} onChange={(e) => setBlogSlug(e.target.value)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-white" />
                </div>

                <div className="space-y-2 border border-slate-800 p-3 rounded-xl bg-slate-900/50">
                  <span className="font-semibold text-slate-300 block">Cover Image (Cloudinary URL or Upload)</span>
                  <div className="flex gap-2">
                    <input type="text" placeholder="https://res.cloudinary.com/..." value={blogImageUrl} onChange={(e) => setBlogImageUrl(e.target.value)} className="flex-1 p-2 rounded-lg bg-slate-950 border border-slate-800 text-white" />
                    <label className="px-3 py-2 bg-blue-600 rounded-lg text-white font-bold cursor-pointer flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" /> Upload
                      <input type="file" accept="image/*" onChange={(e) => handleCloudinaryUpload(e, "blog")} className="hidden" />
                    </label>
                  </div>
                  {blogImageUrl && <p className="text-[10px] text-emerald-400 truncate">URL: {blogImageUrl}</p>}
                </div>

                <input type="text" placeholder="Tags (comma separated, e.g. #Next.js, #React, #Python)" value={blogTags} onChange={(e) => setBlogTags(e.target.value)} className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white" />

                <textarea placeholder="Short Excerpt (Card Summary)" value={blogExcerpt} onChange={(e) => setBlogExcerpt(e.target.value)} maxLength={600} className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white h-16" />

                <textarea placeholder="Full Article Content (Markdown / HTML / Text)" value={blogContent} onChange={(e) => setBlogContent(e.target.value)} maxLength={100000} className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white h-28" />

                <fieldset className="space-y-3 border border-slate-800 p-4 rounded-xl">
                  <legend className="px-2 font-semibold text-slate-300">Search & social metadata</legend>
                  <input type="text" placeholder="SEO Title (up to 70 characters)" value={blogSeoTitle} onChange={(e) => setBlogSeoTitle(e.target.value)} maxLength={70} className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white" />
                  <textarea placeholder="Meta description (up to 200 characters)" value={blogSeoDescription} onChange={(e) => setBlogSeoDescription(e.target.value)} maxLength={200} className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white" />
                </fieldset>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={publishImmediately} onChange={(e) => setPublishImmediately(e.target.checked)} className="rounded bg-slate-900 border-slate-800 text-blue-600" />
                  <span>Publish immediately</span>
                </label>

                <button type="submit" className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl text-white font-bold text-xs flex items-center gap-1.5">
                  {editingBlogId ? "Update Blog Post" : "Publish Blog Post"}
                </button>
              </form>
            )}

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-300">Published Articles</h4>
              <div className="grid gap-3">
                {blogs.map((b) => (
                  <div key={b.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-start">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${b.published ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" : "text-amber-400 bg-amber-500/10 border-amber-500/20"}`}>{b.published ? "Published" : "Draft"}</span>
                        <span className="text-[10px] text-slate-500">
  {sanitizeVal(b.createdAt) || "Recent"}
</span>
                      </div>
                      <h4 className="font-bold text-white text-sm">{typeof b.title === "object" ? (b.title.title || JSON.stringify(b.title)) : b.title}</h4>
                      <p className="text-xs text-slate-300">{typeof (b.excerpt || b.content) === "object" ? JSON.stringify(b.excerpt || b.content) : String(b.excerpt || b.content || "").substring(0, 100)}</p>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {(Array.isArray(b.tags) ? b.tags : typeof b.tags === "string" ? b.tags.split(",") : []).map((t: string, i: number) => (
                          <span key={i} className="text-[10px] bg-slate-900 text-blue-400 px-2 py-0.5 rounded border border-slate-800">{t.trim()}</span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2"><button onClick={() => startEditBlog(b)} className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20" title="Edit blog"><Pencil className="w-3.5 h-3.5" /></button><button onClick={() => deleteItem("blogs", b.id, blogs, setBlogs)} className="p-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20" title="Delete blog"><Trash2 className="w-3.5 h-3.5" /></button></div>
                  </div>
                ))}
              </div>
            </div>
              </div>
            )}

            {blogView === "projects" && (
              <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold text-white">Projects & Case Studies</h3>
                <p className="text-xs text-slate-400">Add and manage portfolio projects synced with Firebase.</p>
              </div>
              <button onClick={() => showProjectForm ? resetProjectForm() : setShowProjectForm(true)} className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold flex items-center gap-1.5">
                <Plus className="w-3.5 h-3.5" /> {showProjectForm ? "Close Form" : "Add New Project"}
              </button>
            </div>

            {showProjectForm && (
              <form onSubmit={handlePublishProject} className="p-5 bg-slate-950 border border-blue-500/30 rounded-2xl space-y-4 text-xs">
                <h4 className="font-bold text-blue-400 text-sm">{editingProjectId ? "Edit Case Study" : "Add New Case Study"}</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input type="text" placeholder="Project Title" value={projTitle} onChange={(e) => setProjTitle(e.target.value)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-white" />
                  <input type="text" placeholder="Category (e.g. Full Stack, AI App)" value={projCategory} onChange={(e) => setProjCategory(e.target.value)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-white" />
                </div>
                <textarea placeholder="Description" value={projDesc} onChange={(e) => setProjDesc(e.target.value)} className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white h-20" />
                <textarea placeholder="Challenge" value={projChallenge} onChange={(e) => setProjChallenge(e.target.value)} className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white h-20" />
                <textarea placeholder="Solution" value={projSolution} onChange={(e) => setProjSolution(e.target.value)} className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white h-20" />
                <textarea placeholder="Result" value={projResult} onChange={(e) => setProjResult(e.target.value)} className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white h-20" />
                <label className="block space-y-2 text-slate-300">
                  <span>Architecture diagram components (one confirmed component per line)</span>
                  <textarea placeholder="Only enter components you can verify; leave blank to hide the diagram." value={projArchitecture} onChange={(e) => setProjArchitecture(e.target.value)} maxLength={4000} className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white h-24" />
                </label>

                <div className="space-y-2 border border-slate-800 p-3 rounded-xl bg-slate-900/50">
                  <span className="font-semibold text-slate-300 block">Project Image (Cloudinary URL or Upload)</span>
                  <div className="flex gap-2">
                    <input type="text" placeholder="https://res.cloudinary.com/..." value={projImage} onChange={(e) => setProjImage(e.target.value)} className="flex-1 p-2 rounded-lg bg-slate-950 border border-slate-800 text-white" />
                    <label className="px-3 py-2 bg-blue-600 rounded-lg text-white font-bold cursor-pointer flex items-center gap-1">
                      <Upload className="w-3.5 h-3.5" /> Upload
                      <input type="file" accept="image/*" onChange={(e) => handleCloudinaryUpload(e, "project")} className="hidden" />
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input type="text" placeholder="Project Status (e.g. Live, Completed)" value={projStatus} onChange={(e) => setProjStatus(e.target.value)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-white" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input type="text" placeholder="Live Demo URL (Optional)" value={projDemo} onChange={(e) => setProjDemo(e.target.value)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-white" />
                  <input type="text" placeholder="GitHub URL (Optional)" value={projGithub} onChange={(e) => setProjGithub(e.target.value)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-white" />
                  <input type="text" placeholder="Tech Stack Tags (Comma separated)" value={projTech} onChange={(e) => setProjTech(e.target.value)} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-white" />
                </div>

                <button type="submit" className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 rounded-xl text-white font-bold text-xs">
                  {editingProjectId ? "Update Case Study" : "Save Case Study"}
                </button>
              </form>
            )}

            <div className="grid gap-3">
              {projects.map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">{p.status || "Live"}</span>
                      <span className="text-[10px] text-slate-400">{p.category}</span>
                    </div>
                    <h4 className="font-bold text-white text-sm mt-1">{typeof p.title === "object" ? (p.title.title || JSON.stringify(p.title)) : p.title}</h4>
                    <p className="text-xs text-slate-300">{typeof p.description === "object" ? (p.description.description || JSON.stringify(p.description)) : p.description}</p>
                    <span className="text-[10px] text-blue-400 block mt-1">Tech: {Array.isArray(p.tags) ? p.tags.join(", ") : (p.tags || p.techStack || "")}</span>
                  </div>
                  <div className="flex items-center gap-2"><button onClick={() => startEditProject(p)} className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20" title="Edit case study"><Pencil className="w-3.5 h-3.5" /></button><button onClick={() => deleteItem("projects", p.id, projects, setProjects)} className="p-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20" title="Delete case study"><Trash2 className="w-3.5 h-3.5" /></button></div>
                </div>
              ))}
            </div>
              </div>
            )}
          </div>
        )}

        {/* REVIEWS */}
        {activeTab === "reviews" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-base font-bold text-white">
                Client Reviews ({reviewsList.length})
              </h3>
            </div>

            {reviewsList.length === 0 ? (
              <div className="p-8 rounded-xl bg-slate-950 border border-slate-800 text-center">
                <Star className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                <p className="text-sm font-semibold text-slate-300">No reviews found</p>
                <p className="text-xs text-slate-500 mt-1">Client reviews will appear here when submitted.</p>
              </div>
            ) : (
              <div className="grid gap-3">
                {reviewsList.map((r) => (
                  <div
                    key={r.id}
                    className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h4 className="font-bold text-white text-sm">
                          {r.name || r.author || "Anonymous Client"}
                        </h4>

                        {r.company && (
                          <p className="text-xs text-slate-400 mt-1">
                            Company: {r.company}
                          </p>
                        )}

                        {r.project && (
                          <p className="text-xs text-slate-400 mt-1">
                            Project: {r.project}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() => deleteItem("reviews", r.id, reviewsList, setReviewsList)}
                        className="shrink-0 p-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20"
                        title="Delete review"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-amber-400 text-sm tracking-wider">
                        {Number(r.rating) > 0 ? "★".repeat(Math.min(5, Number(r.rating))) : "No rating"}
                      </span>

                      {Number(r.rating) > 0 && (
                        <span className="text-xs text-slate-400">
                          {r.rating}/5
                        </span>
                      )}

                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${
                        r.approved
                          ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
                          : "text-amber-400 bg-amber-500/10 border-amber-500/20"
                      }`}>
                        {r.approved ? "APPROVED" : "PENDING APPROVAL"}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleReviewApproval(r.id, !r.approved)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold border transition-colors ${
                        r.approved
                          ? "bg-amber-500/10 text-amber-400 border-amber-500/20 hover:bg-amber-500/20"
                          : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20"
                      }`}
                    >
                      {r.approved ? "Unapprove Review" : "Approve Review"}
                    </button>

                    <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                      {r.comment || "No review comment provided."}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span>{r.createdAt ? (typeof r.createdAt === "object" && "seconds" in r.createdAt ? new Date(Number(r.createdAt.seconds) * 1000).toLocaleString() : new Date(r.createdAt).toLocaleString()) : ""}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ORDERS */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-white">Client Order Management</h3>
              <p className="text-xs text-slate-400 mt-1">Manage customer orders, project progress, payments and AI-generated proposals.</p>
            </div>

            {/* ORDER STATISTICS */}
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <p className="text-xs text-slate-400">Total Orders</p>
                <p className="text-2xl font-bold text-white mt-1">{orders.length}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <p className="text-xs text-slate-400">Pending Orders</p>
                <p className="text-2xl font-bold text-amber-400 mt-1">{orders.filter((o) => String(o.status || "Pending").toLowerCase() === "pending").length}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <p className="text-xs text-slate-400">Completed Orders</p>
                <p className="text-2xl font-bold text-emerald-400 mt-1">{orders.filter((o) => String(o.status || "").toLowerCase() === "completed").length}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <p className="text-xs text-slate-400">Payment Verification</p>
                <p className="text-2xl font-bold text-blue-400 mt-1">{orders.filter((o) => String(typeof o.payment === "object" && o.payment !== null ? o.payment.status : o.paymentStatus || "").toLowerCase().replace(/[\s-]/g, "_") === "pending_verification").length}</p>
              </div>
            </div>

            {/* ORDER FILTERS */}
            <div className="flex flex-wrap gap-2">
              {["All Orders", "Pending", "In Progress", "Completed", "Cancelled"].map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setOrderFilter(filter)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-colors ${
                    orderFilter === filter
                      ? "bg-blue-600 border-blue-500 text-white"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {filter}
                  <span className="ml-2 opacity-70">
                    {filter === "All Orders"
                      ? orders.length
                      : orders.filter((o) => {
                          const status = String(o.status || "Pending").toLowerCase().replace(/_/g, " ").trim();
                          return status === filter.toLowerCase();
                        }).length}
                  </span>
                </button>
              ))}
            </div>

            {orderActionError && (
              <div className="p-3 rounded-lg border border-red-500/30 bg-red-500/10 text-red-400 text-sm">
                {orderActionError}
              </div>
            )}

            {/* ORDER RECORDS */}
            {orders.filter((o) => {
              if (orderFilter === "All Orders") return true;
              const status = String(o.status || "Pending").toLowerCase().replace(/_/g, " ").trim();
              return status === orderFilter.toLowerCase();
            }).length === 0 ? (
              <div className="p-8 rounded-xl bg-slate-950 border border-slate-800 text-center">
                <ShoppingBag className="w-9 h-9 text-slate-600 mx-auto mb-3" />
                <h4 className="text-white font-bold">No Orders Found</h4>
                <p className="text-sm text-slate-400 mt-1">Orders matching this filter will appear here.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {orders
                  .filter((o) => {
                    if (orderFilter === "All Orders") return true;
                    const status = String(o.status || "Pending").toLowerCase().replace(/_/g, " ").trim();
                    return status === orderFilter.toLowerCase();
                  })
                  .map((o) => {
                    const client = typeof o.client === "object" && o.client !== null ? o.client : {};
                    const clientName =
                      client.fullName || client.name || o.clientName || o.customerName ||
                      o.fullName || o.name || (typeof o.client === "string" ? o.client : "") ||
                      "Unnamed Client";

                    const email = client.email || o.clientEmail || o.email || o.contact || "";
                    const serviceRaw = o.serviceTitle || o.service || o.serviceId || "";
                    const service = typeof serviceRaw === "object" && serviceRaw !== null
                      ? serviceRaw.title || serviceRaw.name || "Service not specified"
                      : serviceRaw || "Service not specified";

                    const detailsRaw = o.projectDetails || o.description || o.milestone || "";
                    const details = typeof detailsRaw === "object" && detailsRaw !== null
                      ? detailsRaw.title || detailsRaw.description || JSON.stringify(detailsRaw)
                      : detailsRaw;

                    const amount = o.totalAmount ?? o.total ?? o.amount ?? o.price ?? o.packagePrice;
                    const currency = String(o.currency || "USD").toUpperCase();
                    const payment = typeof o.payment === "object" && o.payment !== null ? o.payment : {};
                    const paymentStatus = String(payment.status || o.paymentStatus || "pending_verification").toLowerCase().replace(/[\s-]/g, "_");
                    const rawStatus = String(o.status || "Pending").toLowerCase().replace(/_/g, " ").trim();

                    const statusValue = ({
                      "pending": "Pending",
                      "in progress": "In Progress",
                      "in review": "In Review",
                      "completed": "Completed",
                      "cancelled": "Cancelled"
                    } as Record<string, string>)[rawStatus] || "Pending";

                    const paymentValue = ["pending_verification", "verified", "failed"].includes(paymentStatus)
                      ? paymentStatus
                      : "pending_verification";

                    const dateValue = o.createdAt || o.date || o.timestamp;
                    const dateObject =
                      typeof dateValue === "object" && dateValue !== null && "seconds" in dateValue
                        ? new Date(Number(dateValue.seconds) * 1000)
                        : typeof dateValue === "string" || typeof dateValue === "number"
                          ? new Date(dateValue)
                          : null;
                    const dateLabel = dateObject && !Number.isNaN(dateObject.getTime())
                      ? dateObject.toLocaleString()
                      : "Date not available";

                    return (
                      <div key={o.id} className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                        {/* CLIENT AND ORDER HEADER */}
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-bold text-white">{clientName}</h4>
                              <span className="text-[10px] font-mono text-slate-500">#{o.id}</span>
                            </div>
                            {email && <p className="text-xs text-slate-400 mt-1">{email}</p>}
                            <p className="text-[11px] text-slate-500 mt-1">Created: {dateLabel}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setProposalClient(String(clientName));
                              setProposalService(String(service));
                              setProposalDetails(String(details || service));
                              setProposalOutput("");
                              setProposalError("");
                              document.getElementById("admin-proposal-writer")?.scrollIntoView({ behavior: "smooth", block: "start" });
                            }}
                            className="px-3 py-2 rounded-lg text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20"
                          >
                            Use in AI Proposal
                          </button>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          <div className="p-3 rounded-lg bg-slate-900/70">
                            <p className="text-[10px] uppercase tracking-wide text-slate-500">Service / Project</p>
                            <p className="text-sm text-slate-200 font-semibold mt-1">{String(service)}</p>
                          </div>
                          <div className="p-3 rounded-lg bg-slate-900/70">
                            <p className="text-[10px] uppercase tracking-wide text-slate-500">Order Amount</p>
                            <p className="text-sm text-emerald-400 font-bold mt-1">
                              {amount !== undefined && amount !== null && amount !== ""
                                ? `${currency} ${String(amount)}`
                                : "Not specified"}
                            </p>
                          </div>
                          <div className="p-3 rounded-lg bg-slate-900/70">
                            <p className="text-[10px] uppercase tracking-wide text-slate-500">Package</p>
                            <p className="text-sm text-slate-200 mt-1">{String(o.packageName || o.package || o.plan || "Not specified")}</p>
                          </div>
                          <div className="p-3 rounded-lg bg-slate-900/70">
                            <p className="text-[10px] uppercase tracking-wide text-slate-500">Payment Method</p>
                            <p className="text-sm text-slate-200 mt-1">{String(payment.method || o.paymentMethod || "Not specified")}</p>
                          </div>
                          <div className="p-3 rounded-lg bg-slate-900/70">
                            <p className="text-[10px] uppercase tracking-wide text-slate-500">Transaction ID</p>
                            <p className="text-sm text-slate-200 mt-1 break-all">{String(payment.transactionId || payment.transaction_id || o.transactionId || o.transaction_id || "Not provided")}</p>
                          </div>
                          <div className="p-3 rounded-lg bg-slate-900/70">
                            <p className="text-[10px] uppercase tracking-wide text-slate-500">Order Reference</p>
                            <p className="text-sm text-slate-200 mt-1 break-all">{String(o.orderNumber || o.orderId || o.reference || o.id)}</p>
                          </div>
                        </div>

                        {details && (
                          <div className="p-3 rounded-lg border border-slate-800">
                            <p className="text-[10px] uppercase tracking-wide text-slate-500 mb-1">Project Requirements</p>
                            <p className="text-sm text-slate-300 whitespace-pre-wrap break-words">{String(details)}</p>
                          </div>
                        )}

                        {/* ORDER AND PAYMENT CONTROLS */}
                        <div className="grid sm:grid-cols-2 gap-3 pt-3 border-t border-slate-800">
                          <label className="block">
                            <span className="text-xs font-semibold text-slate-400 block mb-2">Order Status</span>
                            <select
                              value={statusValue}
                              disabled={updatingOrderId === o.id}
                              onChange={(e) => updateAdminOrder(o, { status: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-blue-500 disabled:opacity-50"
                            >
                              <option value="Pending">Pending</option>
                              <option value="In Progress">In Progress</option>
                              <option value="In Review">In Review</option>
                              <option value="Completed">Completed</option>
                              <option value="Cancelled">Cancelled</option>
                            </select>
                          </label>

                          <label className="block">
                            <span className="text-xs font-semibold text-slate-400 block mb-2">Payment Status</span>
                            <select
                              value={paymentValue}
                              disabled={updatingOrderId === o.id}
                              onChange={(e) => updateAdminOrder(o, { paymentStatus: e.target.value })}
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-blue-500 disabled:opacity-50"
                            >
                              <option value="pending_verification">Pending Verification</option>
                              <option value="verified">Verified</option>
                              <option value="failed">Failed</option>
                            </select>
                          </label>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className={`text-xs font-semibold ${
                            paymentValue === "verified" ? "text-emerald-400" :
                            paymentValue === "failed" ? "text-red-400" : "text-amber-400"
                          }`}>
                            Payment: {paymentValue.replace(/_/g, " ")}
                          </span>
                          <div className="flex items-center gap-2">
                            {updatingOrderId === o.id && (
                              <span className="text-xs text-blue-400">Updating...</span>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                if (window.confirm("Delete this order permanently?")) {
                                  deleteItem("orders", o.id, orders, setOrders);
                                }
                              }}
                              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 text-xs font-bold"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Delete Order
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}

            {/* AI PROPOSAL WRITER */}
            <div id="admin-proposal-writer" className="p-4 sm:p-6 rounded-2xl bg-slate-950 border border-blue-500/20 space-y-4 scroll-mt-6">
              <div>
                <h3 className="text-lg font-bold text-white">AI Proposal Writer</h3>
                <p className="text-xs text-slate-400 mt-1">Generate a professional project proposal using your client requirements. You can edit and copy the generated draft.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-xs font-semibold text-slate-400 block mb-2">Client Name</span>
                  <input
                    value={proposalClient}
                    onChange={(e) => setProposalClient(e.target.value)}
                    placeholder="Enter client name"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-3 text-sm text-white outline-none focus:border-blue-500"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-400 block mb-2">Service / Project Title *</span>
                  <input
                    value={proposalService}
                    onChange={(e) => setProposalService(e.target.value)}
                    placeholder="e.g. Business Website Development"
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-3 text-sm text-white outline-none focus:border-blue-500"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-semibold text-slate-400 block mb-2">Project Requirements *</span>
                <textarea
                  rows={5}
                  value={proposalDetails}
                  onChange={(e) => setProposalDetails(e.target.value)}
                  placeholder="Describe project scope, features, requirements, deliverables and client expectations..."
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-3 text-sm text-white outline-none focus:border-blue-500 resize-y"
                />
              </label>

              {proposalError && (
                <p className="text-sm text-red-400">{proposalError}</p>
              )}

              <button
                type="button"
                onClick={generateAdminProposal}
                disabled={generatingProposal}
                className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm font-bold"
              >
                {generatingProposal ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Generating Proposal...</>
                ) : (
                  <>Generate AI Proposal <ArrowRight className="w-4 h-4" /></>
                )}
              </button>

              {proposalOutput && (
                <div className="space-y-3 pt-4 border-t border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-white">Generated Proposal</h4>
                    <button
                      type="button"
                      onClick={() => navigator.clipboard.writeText(proposalOutput)}
                      className="px-3 py-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-bold"
                    >
                      Copy Proposal
                    </button>
                  </div>
                  <textarea
                    rows={18}
                    value={proposalOutput}
                    onChange={(e) => setProposalOutput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-sm text-slate-200 outline-none focus:border-blue-500 resize-y leading-relaxed"
                  />
                  <p className="text-[11px] text-slate-500">You can edit this draft before copying or sharing it with your client.</p>
                </div>
              )}
            </div>
          </div>
        )}        {/* CRM */}
        {activeTab === "crm" && (
          <div className="space-y-8">

            {/* CRM Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white">Mini CRM & Lead Pipeline</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Manage manual leads and track incoming customer orders.
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {crmLeads.length + crmOrders.length} Total Leads
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCrmForm({
                    client: "",
                    email: "",
                    stage: "New",
                    value: "",
                    notes: ""
                  });
                  setEditingCrmId(null);
                  setCrmActionError("");
                  setShowCrmForm(true);
                }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold"
              >
                <Plus className="w-4 h-4" />
                Add Manual Lead
              </button>
            </div>

            {crmActionError && !showCrmForm && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {crmActionError}
              </div>
            )}

            {/* Manual Lead Form */}
            {showCrmForm && (
              <div className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-bold text-white">
                      {editingCrmId ? "Edit Manual Lead" : "Create Manual Lead"}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Saved in the existing crm_leads collection.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetCrmForm}
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {crmActionError && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    {crmActionError}
                  </div>
                )}

                <form onSubmit={handleSaveCrmLead} className="grid md:grid-cols-2 gap-4">
                  <label className="space-y-2 text-sm text-slate-300">
                    Client Name *
                    <input
                      required
                      value={crmForm.client}
                      onChange={(e) => setCrmForm({ ...crmForm, client: e.target.value })}
                      placeholder="Enter client name"
                      className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500"
                    />
                  </label>

                  <label className="space-y-2 text-sm text-slate-300">
                    Email
                    <input
                      type="email"
                      value={crmForm.email}
                      onChange={(e) => setCrmForm({ ...crmForm, email: e.target.value })}
                      placeholder="client@example.com"
                      className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500"
                    />
                  </label>

                  <label className="space-y-2 text-sm text-slate-300">
                    Lead Stage *
                    <select
                      required
                      value={crmForm.stage}
                      onChange={(e) => setCrmForm({ ...crmForm, stage: e.target.value })}
                      className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500"
                    >
                      {["New", "Contacted", "Qualified", "Proposal Sent", "In Progress", "Closed Won", "Closed Lost"].map((stage) => (
                        <option key={stage} value={stage}>{stage}</option>
                      ))}
                    </select>
                  </label>

                  <label className="space-y-2 text-sm text-slate-300">
                    Lead Value
                    <input
                      value={crmForm.value}
                      onChange={(e) => setCrmForm({ ...crmForm, value: e.target.value })}
                      placeholder="e.g. $500 or PKR 50000"
                      className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500"
                    />
                  </label>

                  <label className="space-y-2 text-sm text-slate-300 md:col-span-2">
                    Notes
                    <textarea
                      rows={3}
                      value={crmForm.notes}
                      onChange={(e) => setCrmForm({ ...crmForm, notes: e.target.value })}
                      placeholder="Project requirements or follow-up notes..."
                      className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500 resize-y"
                    />
                  </label>

                  <div className="md:col-span-2 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={resetCrmForm}
                      className="px-4 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={savingCrmLead}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-sm"
                    >
                      {savingCrmLead
                        ? <Loader2 className="w-4 h-4 animate-spin" />
                        : <Save className="w-4 h-4" />}
                      {savingCrmLead ? "Saving..." : editingCrmId ? "Update Lead" : "Create Lead"}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Manual Leads */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-base font-bold text-white">Manual Leads</h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Leads created and managed directly in CRM.
                  </p>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  {crmLeads.length} Records
                </span>
              </div>

              {crmLeads.length === 0 ? (
                <div className="p-8 rounded-2xl bg-slate-950/60 border border-slate-800 text-center">
                  <Users className="w-9 h-9 text-slate-600 mx-auto mb-3" />
                  <h4 className="text-white font-bold">No Manual Leads Yet</h4>
                  <p className="text-sm text-slate-400 mt-2">
                    Use Add Manual Lead to create your first CRM record.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {crmLeads.map((lead) => (
                    <div
                      key={lead.id}
                      className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
                    >
                      <div className="space-y-2 min-w-0">
                        <h4 className="font-bold text-white text-base">
                          {sanitizeVal(lead.client || lead.clientName || lead.name) || "Unnamed Client"}
                        </h4>

                        {lead.email && (
                          <p className="text-xs text-slate-400 flex items-center gap-2">
                            <Mail className="w-3 h-3" />
                            {sanitizeVal(lead.email)}
                          </p>
                        )}

                        <p className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Created: {sanitizeVal(lead.createdAt || lead.date) || "Date not available"}
                        </p>

                        <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 inline-block">
                          {sanitizeVal(lead.stage) || "Stage not set"}
                        </span>

                        {lead.notes && (
                          <p className="text-sm text-slate-400 max-w-2xl">
                            {sanitizeVal(lead.notes)}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        {lead.value !== undefined && lead.value !== null && lead.value !== "" && (
                          <span className="text-lg font-extrabold text-emerald-400">
                            {sanitizeVal(lead.value)}
                          </span>
                        )}

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => startEditCrmLead(lead)}
                            title="Edit lead"
                            className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteItem("crm_leads", lead.id, crmLeads, setCrmLeads)}
                            title="Delete lead"
                            className="p-2.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Automatic Order Leads - Read Only */}
            <section className="space-y-4 pt-5 border-t border-slate-800">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-base font-bold text-white flex items-center gap-2">
                    <ShoppingBag className="w-5 h-5 text-emerald-400" />
                    Automatic Order Leads
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Derived from existing Firestore orders. Read-only in CRM.
                  </p>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {crmOrders.length} Orders
                </span>
              </div>

              {crmOrders.length === 0 ? (
                <div className="p-8 rounded-2xl bg-slate-950/60 border border-slate-800 text-center">
                  <ShoppingBag className="w-9 h-9 text-slate-600 mx-auto mb-3" />
                  <h4 className="text-white font-bold">No Order Leads Yet</h4>
                  <p className="text-sm text-slate-400 mt-2">
                    New customer orders will automatically appear here.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {crmOrders.map((order) => {
                    const clientObject =
                      typeof order.client === "object" && order.client !== null
                        ? order.client
                        : {};

                    const clientName =
                      clientObject.fullName ||
                      clientObject.name ||
                      order.clientName ||
                      order.customerName ||
                      order.fullName ||
                      order.name ||
                      (typeof order.client === "string" ? order.client : "") ||
                      "Unnamed Client";

                    const email =
                      order.email ||
                      order.clientEmail ||
                      clientObject.email ||
                      "";

                    const projectDetails =
                      typeof order.projectDetails === "object" && order.projectDetails !== null
                        ? order.projectDetails.title || order.projectDetails.description
                        : order.projectDetails;

                    const service =
                      order.serviceTitle ||
                      order.service ||
                      projectDetails ||
                      "Customer Order";

                    const amount =
                      order.total ??
                      order.totalAmount ??
                      order.amount ??
                      order.price ??
                      order.packagePrice;

                    const paymentStatus =
                      typeof order.payment === "object" && order.payment !== null
                        ? order.payment.status
                        : order.paymentStatus;

                    return (
                      <div
                        key={order.id}
                        className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
                      >
                        <div className="space-y-2 min-w-0">
                          <h4 className="font-bold text-white text-base">
                            {sanitizeVal(clientName)}
                          </h4>

                          {email && (
                            <p className="text-xs text-slate-400 flex items-center gap-2">
                              <Mail className="w-3 h-3" />
                              {sanitizeVal(email)}
                            </p>
                          )}

                          <p className="text-sm text-slate-300">
                            {sanitizeVal(service)}
                          </p>

                          <p className="text-xs text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Ordered: {sanitizeVal(order.createdAt) || "Date not available"}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                              {sanitizeVal(order.status) || "Pending"}
                            </span>

                            {paymentStatus && (
                              <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                                Payment: {sanitizeVal(paymentStatus).replace(/_/g, " ")}
                              </span>
                            )}

                            <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                              Order #{sanitizeVal(order.orderId || order.id)}
                            </span>
                          </div>
                        </div>

                        {amount !== undefined && amount !== null && amount !== "" && (
                          <span className="text-lg font-extrabold text-emerald-400">
                            {typeof amount === "number"
                              ? `${order.currency || "USD"} ${amount.toLocaleString()}`
                              : sanitizeVal(amount)}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}

      </div>

    </div>
  );
}
















