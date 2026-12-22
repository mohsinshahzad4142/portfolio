"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, Loader2, Pencil, Plus, Save, Trash2, X } from "lucide-react";

type ServiceRecord = {
  id: string;
  title?: string;
  slug?: string;
  category?: string;
  price?: string;
  description?: string;
  delivery?: string;
  revisions?: string;
  includes?: string[];
};

type ServiceForm = {
  title: string;
  slug: string;
  category: string;
  price: string;
  description: string;
  delivery: string;
  revisions: string;
  includes: string;
};

const EMPTY_FORM: ServiceForm = {
  title: "",
  slug: "",
  category: "",
  price: "",
  description: "",
  delivery: "",
  revisions: "",
  includes: "",
};

function toForm(service: ServiceRecord): ServiceForm {
  return {
    title: service.title || "",
    slug: service.slug || "",
    category: service.category || "",
    price: service.price || "",
    description: service.description || "",
    delivery: service.delivery || "",
    revisions: service.revisions || "",
    includes: (service.includes || []).join("\n"),
  };
}

export default function AdminServicesPage() {
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [form, setForm] = useState<ServiceForm>(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadServices = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/data", { cache: "no-store" });
      if (!response.ok) throw new Error(response.status === 401 ? "Your admin session has expired." : "Could not load services.");
      const payload = await response.json();
      const collection = payload.collections?.find((item: { collection: string }) => item.collection === "services");
      setServices(Array.isArray(collection?.records) ? collection.records : []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load services.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadServices();
  }, [loadServices]);

  const closeForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setShowForm(false);
    setError("");
  };

  const saveService = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    const data = {
      ...form,
      title: form.title.trim(),
      slug: form.slug.trim() || form.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""),
      includes: form.includes.split("\n").map((item) => item.trim()).filter(Boolean),
    };

    try {
      const response = await fetch("/api/admin/data", {
        method: editingId ? "PATCH" : "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          collection: "services",
          ...(editingId ? { id: editingId } : {}),
          data,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save service.");
      closeForm();
      await loadServices();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not save service.");
    } finally {
      setSaving(false);
    }
  };

  const deleteService = async (service: ServiceRecord) => {
    if (!window.confirm(`Delete “${service.title || "this service"}”?`)) return;
    setError("");
    try {
      const response = await fetch("/api/admin/data", {
        method: "DELETE",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collection: "services", id: service.id }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not delete service.");
      setServices((current) => current.filter((item) => item.id !== service.id));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete service.");
    }
  };

  const fields: { key: keyof ServiceForm; label: string; multiline?: boolean }[] = [
    { key: "title", label: "Service name" },
    { key: "slug", label: "URL slug" },
    { key: "category", label: "Category" },
    { key: "price", label: "Starting price" },
    { key: "delivery", label: "Delivery window" },
    { key: "revisions", label: "Revisions" },
    { key: "description", label: "Description", multiline: true },
    { key: "includes", label: "What’s included (one item per line)", multiline: true },
  ];

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 md:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link href="/admin" className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-4 py-2 text-sm text-slate-300 hover:text-white">
            <ArrowLeft size={16} /> Admin dashboard
          </Link>
          <button
            type="button"
            onClick={() => { setForm(EMPTY_FORM); setEditingId(null); setShowForm(true); }}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
          >
            <Plus size={16} /> Add service
          </button>
        </div>

        <header className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-blue-400">Portfolio operations</p>
          <h1 className="text-3xl font-bold tracking-tight text-white">Service catalog</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-400">Create and maintain service records in the protected Firestore admin catalog.</p>
        </header>

        {error && <p role="alert" className="rounded-lg border border-red-900 bg-red-950/50 p-4 text-sm text-red-300">{error}</p>}

        {showForm && (
          <form onSubmit={saveService} className="space-y-5 rounded-xl border border-slate-800 bg-slate-900 p-5 md:p-7">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-white">{editingId ? "Edit service" : "New service"}</h2>
              <button type="button" onClick={closeForm} aria-label="Close service form" className="rounded-md p-2 text-slate-400 hover:bg-slate-800 hover:text-white"><X size={18} /></button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {fields.map(({ key, label, multiline }) => (
                <label key={key} className={`space-y-2 text-sm text-slate-300 ${multiline ? "md:col-span-2" : ""}`}>
                  <span>{label}</span>
                  {multiline ? (
                    <textarea
                      rows={key === "includes" ? 5 : 4}
                      maxLength={key === "description" ? 5000 : undefined}
                      value={form[key]}
                      onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-white outline-none focus:border-blue-500"
                    />
                  ) : (
                    <input
                      type="text"
                      maxLength={key === "title" ? 160 : 180}
                      required={key === "title"}
                      value={form[key]}
                      onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))}
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-white outline-none focus:border-blue-500"
                    />
                  )}
                </label>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60">
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                {editingId ? "Save changes" : "Create service"}
              </button>
              <button type="button" onClick={closeForm} className="rounded-lg border border-slate-700 px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-800">Cancel</button>
            </div>
          </form>
        )}

        {loading ? (
          <div className="flex items-center gap-3 py-16 text-sm text-slate-400"><Loader2 className="animate-spin" size={18} /> Loading services…</div>
        ) : services.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 px-6 py-14 text-center">
            <h2 className="font-semibold text-white">No service records yet</h2>
            <p className="mt-2 text-sm text-slate-400">Add your first service to begin managing the catalog.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.id} className="flex flex-col justify-between gap-5 rounded-xl border border-slate-800 bg-slate-900 p-5">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-blue-400">{service.category || "Uncategorized"}</p>
                      <h2 className="mt-1 text-lg font-semibold text-white">{service.title || "Untitled service"}</h2>
                    </div>
                    {service.price && <span className="shrink-0 rounded-md bg-slate-800 px-2.5 py-1 text-sm font-medium text-slate-200">{service.price}</span>}
                  </div>
                  {service.description && <p className="text-sm leading-relaxed text-slate-400">{service.description}</p>}
                  <div className="flex flex-wrap gap-2 text-xs text-slate-400">
                    {service.delivery && <span className="rounded-md border border-slate-700 px-2 py-1">{service.delivery}</span>}
                    {service.revisions && <span className="rounded-md border border-slate-700 px-2 py-1">{service.revisions}</span>}
                  </div>
                </div>
                <div className="flex gap-2 border-t border-slate-800 pt-4">
                  <button type="button" onClick={() => { setEditingId(service.id); setForm(toForm(service)); setShowForm(true); }} className="inline-flex items-center gap-2 rounded-md border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800"><Pencil size={14} /> Edit</button>
                  <button type="button" onClick={() => void deleteService(service)} className="inline-flex items-center gap-2 rounded-md border border-red-900 px-3 py-2 text-sm text-red-300 hover:bg-red-950"><Trash2 size={14} /> Delete</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
