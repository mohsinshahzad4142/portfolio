"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import {
  Users, ArrowLeft, Clock, Loader2, Plus, Pencil,
  Trash2, X, ShoppingBag, Save, Mail
} from "lucide-react";

type LeadForm = {
  client: string;
  email: string;
  stage: string;
  value: string;
  notes: string;
};

const EMPTY_FORM: LeadForm = {
  client: "",
  email: "",
  stage: "New",
  value: "",
  notes: "",
};

const LEAD_STAGES = [
  "New",
  "Contacted",
  "Qualified",
  "Proposal Sent",
  "In Progress",
  "Closed Won",
  "Closed Lost",
];

type CrmRecord = Record<string, unknown> & { id: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getDisplayText(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return "";
}

function getErrorMessage(error: unknown, fallback: string): string {
  if (isRecord(error) && typeof error.message === "string") {
    return error.message;
  }
  return fallback;
}

function getTimestampMs(value: unknown): number {
  if (isRecord(value) && typeof value.seconds === "number") {
    return value.seconds * 1000;
  }

  if (
    typeof value !== "string" &&
    typeof value !== "number" &&
    !(value instanceof Date)
  ) {
    return 0;
  }

  const timestamp = new Date(value).getTime();
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function normalizeCrmRecords(value: unknown): CrmRecord[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter(
      (item): item is Record<string, unknown> =>
        isRecord(item) &&
        (typeof item.id === "string" || typeof item.id === "number")
    )
    .map((item) => ({
      ...item,
      id: String(item.id),
    }));
}

function getClientName(lead: CrmRecord): string {
  const client =
    lead.client ??
    lead.clientName ??
    lead.name ??
    lead.fullName ??
    lead.customerName;

  if (isRecord(client)) {
    return (
      getDisplayText(client.fullName) ||
      getDisplayText(client.name) ||
      getDisplayText(client.email) ||
      "Unnamed Client"
    );
  }

  return getDisplayText(client) || "Unnamed Client";
}

function getEmail(lead: CrmRecord): string {
  const client = isRecord(lead.client) ? lead.client : null;
  const email =
    lead.email ??
    lead.clientEmail ??
    client?.email;

  return getDisplayText(email);
}

function getLeadValue(lead: CrmRecord): string | null {
  const value =
    lead.value ??
    lead.amount ??
    lead.totalAmount ??
    lead.total ??
    lead.price;

  if (value === undefined || value === null || value === "") {
    return null;
  }

  if (typeof value === "number") {
    const currency = getDisplayText(lead.currency) || "USD";
    return `${currency} ${value.toLocaleString()}`;
  }

  return getDisplayText(value) || null;
}

function getOrderService(order: CrmRecord): string {
  const details = isRecord(order.projectDetails)
    ? order.projectDetails
    : null;

  return (
    getDisplayText(details?.title) ||
    getDisplayText(order.serviceTitle) ||
    getDisplayText(order.service) ||
    getDisplayText(order.projectDetails) ||
    "Order"
  );
}

export default function MiniCrmPage() {
  const [leads, setLeads] = useState<CrmRecord[]>([]);
  const [orders, setOrders] = useState<CrmRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<LeadForm>(EMPTY_FORM);

  const loadCrmData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/admin/data", {
        method: "GET",
        cache: "no-store",
        credentials: "same-origin",
      });

      if (!response.ok) {
        throw new Error(
          response.status === 401
            ? "Admin session expired. Please log in again."
            : "Could not load CRM records."
        );
      }

      const result: unknown = await response.json();

      const collections =
        isRecord(result) && Array.isArray(result.collections)
          ? result.collections.filter(isRecord)
          : [];

      const manualCollection = collections.find(
        (item) => item.collection === "crm_leads"
      );

      const orderCollection = collections.find(
        (item) => item.collection === "orders"
      );

      const sortByDate = (records: CrmRecord[]) =>
        [...records].sort(
          (a, b) =>
            getTimestampMs(b.createdAt ?? b.date) -
            getTimestampMs(a.createdAt ?? a.date)
        );

      setLeads(
        sortByDate(normalizeCrmRecords(manualCollection?.records))
      );
      setOrders(
        sortByDate(normalizeCrmRecords(orderCollection?.records))
      );
    } catch (err: unknown) {
      console.error("CRM fetch error:", err);
      setError(getErrorMessage(err, "Could not load CRM records."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(() => loadCrmData());
  }, [loadCrmData]);

  const getDateLabel = (value: unknown) => {
    if (!value) return "Date not available";

    const timestamp = getTimestampMs(value);
    if (!timestamp) return "Date not available";

    const date = new Date(timestamp);

    return Number.isNaN(date.getTime())
      ? "Date not available"
      : date.toLocaleDateString();
  };

  const resetForm = () => {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setShowForm(false);
    setActionError("");
  };

  const startEdit = (lead: CrmRecord) => {
    setForm({
      client: getClientName(lead),
      email: getEmail(lead),
      stage: getDisplayText(lead.stage) || "New",
      value:
        lead.value === undefined || lead.value === null
          ? ""
          : getDisplayText(lead.value),
      notes: getDisplayText(lead.notes),
    });
    setEditingId(lead.id);
    setShowForm(true);
    setActionError("");
  };
  const saveLead = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setActionError("");

    try {
      const payload = {
        client: form.client.trim(),
        email: form.email.trim(),
        stage: form.stage,
        value: form.value.trim(),
        notes: form.notes.trim(),
      };

      const response = await fetch("/api/admin/data", {
        method: editingId ? "PATCH" : "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          editingId
            ? { collection: "crm_leads", id: editingId, data: payload }
            : { collection: "crm_leads", data: payload }
        ),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Could not save CRM lead.");
      }

      resetForm();
      await loadCrmData();
    } catch (err: unknown) {
      setActionError(getErrorMessage(err, "Could not save CRM lead."));
    } finally {
      setSaving(false);
    }
  };

  const deleteLead = async (id: string) => {
    if (!window.confirm("Delete this manual CRM lead? This cannot be undone.")) {
      return;
    }

    setDeletingId(id);
    setActionError("");

    try {
      const response = await fetch("/api/admin/data", {
        method: "DELETE",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collection: "crm_leads", id }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Could not delete CRM lead.");
      }

      setLeads((current) => current.filter((lead) => lead.id !== id));
    } catch (err: unknown) {
      setActionError(getErrorMessage(err, "Could not delete CRM lead."));
    } finally {
      setDeletingId("");
    }
  };

  const totalLeads = leads.length + orders.length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 border-b border-slate-900">
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-blue-600/10 text-blue-400 border border-blue-500/20">
              CRM Module
            </span>
            <h1 className="text-2xl font-extrabold text-white mt-1">
              Mini CRM & Lead Pipeline
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Manage manual leads and track customer orders in one place.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Users className="w-4 h-4" />
            {totalLeads} Leads
          </div>
          <button
            onClick={() => {
              setForm(EMPTY_FORM);
              setEditingId(null);
              setActionError("");
              setShowForm(true);
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold"
          >
            <Plus className="w-4 h-4" />
            Add Lead
          </button>
        </div>
      </div>

      {error && (
        <div className="p-5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {error}
        </div>
      )}

      {actionError && !showForm && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          {actionError}
        </div>
      )}

      {showForm && (
        <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">
              {editingId ? "Edit Manual Lead" : "Create Manual Lead"}
            </h2>
            <button
              type="button"
              onClick={resetForm}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {actionError && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {actionError}
            </div>
          )}

          <form onSubmit={saveLead} className="grid md:grid-cols-2 gap-4">
            <label className="space-y-2 text-sm text-slate-300">
              Client Name *
              <input
                required
                value={form.client}
                onChange={(e) => setForm({ ...form, client: e.target.value })}
                placeholder="Enter client name"
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </label>

            <label className="space-y-2 text-sm text-slate-300">
              Email
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="client@example.com"
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </label>

            <label className="space-y-2 text-sm text-slate-300">
              Lead Stage *
              <select
                required
                value={form.stage}
                onChange={(e) => setForm({ ...form, stage: e.target.value })}
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500"
              >
                {LEAD_STAGES.map((stage) => (
                  <option key={stage} value={stage}>{stage}</option>
                ))}
              </select>
            </label>

            <label className="space-y-2 text-sm text-slate-300">
              Lead Value
              <input
                value={form.value}
                onChange={(e) => setForm({ ...form, value: e.target.value })}
                placeholder="e.g. $500 or PKR 50000"
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500"
              />
            </label>

            <label className="space-y-2 text-sm text-slate-300 md:col-span-2">
              Notes
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Add project requirements or follow-up notes..."
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500 resize-y"
              />
            </label>

            <div className="md:col-span-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2.5 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-sm"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                {saving ? "Saving..." : editingId ? "Update Lead" : "Create Lead"}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center gap-3 py-16 text-slate-400">
          <Loader2 className="w-5 h-5 animate-spin" />
          Loading CRM leads...
        </div>
      ) : (
        <>
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">Manual Leads</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Leads created and managed directly in CRM.
                </p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {leads.length} Records
              </span>
            </div>

            {leads.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
                <Users className="w-9 h-9 text-slate-600 mx-auto mb-3" />
                <h3 className="text-white font-bold">No Manual Leads Yet</h3>
                <p className="text-sm text-slate-400 mt-2">
                  Use Add Lead to create your first CRM record.
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {leads.map((lead) => {
                  const value = getLeadValue(lead);

                  return (
                    <div
                      key={lead.id}
                      className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
                    >
                      <div className="space-y-2 min-w-0">
                        <h3 className="font-bold text-white text-base">
                          {getClientName(lead)}
                        </h3>

                        {getEmail(lead) && (
                          <p className="text-xs text-slate-400 flex items-center gap-2">
                            <Mail className="w-3 h-3" />
                            {getEmail(lead)}
                          </p>
                        )}

                        <p className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Created: {getDateLabel(lead.createdAt || lead.date)}
                        </p>

                        <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 inline-block">
                          {getDisplayText(lead.stage) || "Stage not set"}
                        </span>

                        {getDisplayText(lead.notes) && (
                          <p className="text-sm text-slate-400 max-w-2xl">
                            {getDisplayText(lead.notes)}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4">
                        {value !== null && (
                          <span className="text-lg font-extrabold text-emerald-400">
                            {value}
                          </span>
                        )}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => startEdit(lead)}
                            title="Edit lead"
                            className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 hover:bg-blue-500/20"
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteLead(lead.id)}
                            disabled={deletingId === lead.id}
                            title="Delete lead"
                            className="p-2.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20 disabled:opacity-50"
                          >
                            {deletingId === lead.id
                              ? <Loader2 className="w-4 h-4 animate-spin" />
                              : <Trash2 className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-emerald-400" />
                  Automatic Order Leads
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Generated from existing Firestore orders. These are read-only here.
                </p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                {orders.length} Orders
              </span>
            </div>

            {orders.length === 0 ? (
              <div className="p-8 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
                <ShoppingBag className="w-9 h-9 text-slate-600 mx-auto mb-3" />
                <h3 className="text-white font-bold">No Order Leads Yet</h3>
                <p className="text-sm text-slate-400 mt-2">
                  Successfully submitted customer orders will automatically appear here.
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {orders.map((order) => {
                  const value = getLeadValue(order);
                  const payment = isRecord(order.payment) ? order.payment : null;
                  const paymentStatus = getDisplayText(payment?.status ?? order.paymentStatus);

                  return (
                    <div
                      key={order.id}
                      className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4"
                    >
                      <div className="space-y-2 min-w-0">
                        <h3 className="font-bold text-white text-base">
                          {getClientName(order)}
                        </h3>

                        {getEmail(order) && (
                          <p className="text-xs text-slate-400 flex items-center gap-2">
                            <Mail className="w-3 h-3" />
                            {getEmail(order)}
                          </p>
                        )}

                        <p className="text-sm text-slate-300">
                          {getOrderService(order)}
                        </p>

                        <p className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Ordered: {getDateLabel(order.createdAt)}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                            {getDisplayText(order.status) || "Pending"}
                          </span>
                          {paymentStatus && (
                            <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                              Payment: {String(paymentStatus).replace(/_/g, " ")}
                            </span>
                          )}
                          <span className="text-xs px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                            Order #{getDisplayText(order.orderId) || order.id}
                          </span>
                        </div>
                      </div>

                      {value !== null && (
                        <span className="text-lg font-extrabold text-emerald-400">
                          {value}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
