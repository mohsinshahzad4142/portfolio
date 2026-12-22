"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ShoppingBag, Loader2, Clock, User, CreditCard } from "lucide-react";

type OrderPayment = {
  status?: unknown;
  method?: unknown;
  trxId?: string | number | null;
  [key: string]: unknown;
};

type AdminOrder = {
  id: string;
  orderId?: string | number | null;
  status?: unknown;
  paymentStatus?: unknown;
  payment?: OrderPayment | null;
  client?: unknown;
  clientName?: unknown;
  clientEmail?: unknown;
  name?: unknown;
  fullName?: unknown;
  customerName?: unknown;
  email?: unknown;
  contact?: unknown;
  createdAt?: unknown;
  totalAmount?: unknown;
  total?: unknown;
  amount?: unknown;
  price?: unknown;
  currency?: unknown;
  serviceTitle?: unknown;
  service?: unknown;
  serviceId?: unknown;
  projectDetails?: unknown;
  packageSelected?: string | number | null;
  [key: string]: unknown;
};

type AdminCollection = {
  collection?: string;
  records?: unknown[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isAdminOrder(value: unknown): value is AdminOrder {
  return isRecord(value) && typeof value.id === "string";
}

function firstText(...values: unknown[]): string {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
  }
  return "";
}

function normalizeStatus(value: unknown): string {
  return String(value || "").toLowerCase().replace(/_/g, " ").trim();
}

function getOrderStatus(order: AdminOrder): string {
  return normalizeStatus(order.status || "pending");
}

function getOrderTimestamp(value: unknown): number {
  if (isRecord(value) && typeof value.seconds === "number") {
    return value.seconds * 1000;
  }

  if (typeof value === "string" || typeof value === "number") {
    const timestamp = new Date(value).getTime();
    return Number.isNaN(timestamp) ? 0 : timestamp;
  }

  return 0;
}

export default function AdminOrders() {
  const [filter, setFilter] = useState("All Orders");
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    let active = true;

    async function fetchOrders() {
      try {
        const response = await fetch("/api/admin/data", {
          method: "GET",
          cache: "no-store",
          credentials: "same-origin",
        });

        if (!response.ok) {
          throw new Error(
            response.status === 401
              ? "Admin session expired. Please log in again."
              : "Could not load orders."
          );
        }

        const result: unknown = await response.json();
        const collections =
          isRecord(result) && Array.isArray(result.collections)
            ? result.collections
            : [];

        const collection = collections.find(
          (item): item is AdminCollection =>
            isRecord(item) && item.collection === "orders"
        );

        const records: AdminOrder[] = (
          Array.isArray(collection?.records)
            ? collection.records.filter(isAdminOrder)
            : []
        ).sort(
          (a, b) =>
            getOrderTimestamp(b.createdAt) - getOrderTimestamp(a.createdAt)
        );

        if (active) {
          setOrders(records);
          setError("");
        }
      } catch (err: unknown) {
        console.error("Orders fetch error:", err);
        if (active) {
          setError(err instanceof Error ? err.message : "Could not load orders.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchOrders();

    return () => {
      active = false;
    };
  }, []);

  const updateOrder = async (
    order: AdminOrder,
    updates: { status?: string; paymentStatus?: string }
  ) => {
    setUpdatingId(order.id);
    setActionError("");

    try {
      const response = await fetch("/api/admin/data", {
        method: "PATCH",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          collection: "orders",
          id: order.id,
          ...updates,
        }),
      });

      const result: unknown = await response.json();
      const errorMessage = isRecord(result) ? firstText(result.error) : "";

      if (!response.ok) {
        throw new Error(errorMessage || "Could not update order.");
      }

      setOrders((current) =>
        current.map((item) => {
          if (item.id !== order.id) return item;

          return {
            ...item,
            ...(updates.status ? { status: updates.status } : {}),
            ...(updates.paymentStatus
              ? {
                  payment: {
                    ...(item.payment || {}),
                    status: updates.paymentStatus,
                  },
                }
              : {}),
          };
        })
      );
    } catch (err: unknown) {
      console.error("Order update error:", err);
      setActionError(err instanceof Error ? err.message : "Could not update order.");
    } finally {
      setUpdatingId(null);
    }
  };
  const getPaymentStatus = (order: AdminOrder): string =>
    normalizeStatus(order.payment?.status || "not specified");

  const getClientName = (order: AdminOrder): string => {
    const client = isRecord(order.client) ? order.client : null;

    return (
      firstText(
        client?.fullName,
        client?.name,
        client?.email,
        order.clientName,
        order.name,
        order.fullName,
        order.customerName,
        typeof order.client === "string" ? order.client : "",
        order.clientEmail,
        order.email
      ) || "Unnamed Client"
    );
  };

  const getClientEmail = (order: AdminOrder): string => {
    const client = isRecord(order.client) ? order.client : null;

    return firstText(
      client?.email,
      order.clientEmail,
      order.email,
      order.contact
    );
  };

  const getOrderAmount = (order: AdminOrder): number => {
    const raw =
      order.totalAmount ?? order.total ?? order.amount ?? order.price;
    const amount = Number(raw);

    return Number.isFinite(amount) ? amount : 0;
  };

  const getCurrency = (order: AdminOrder): string =>
    (firstText(order.currency, "USD") || "USD").toUpperCase();

  const formatAmount = (amount: number, currency: string) =>
    `${currency} ${amount.toLocaleString(undefined, {
      maximumFractionDigits: 2,
    })}`;

  const getDateLabel = (value: unknown): string => {
    if (!value) return "Date not available";

    const date =
      isRecord(value) && typeof value.seconds === "number"
        ? new Date(value.seconds * 1000)
        : typeof value === "string" || typeof value === "number"
          ? new Date(value)
          : new Date(Number.NaN);

    return Number.isNaN(date.getTime())
      ? "Date not available"
      : date.toLocaleString();
  };

  const getService = (order: AdminOrder): string => {
    const service = order.serviceTitle || order.service || order.serviceId;

    if (isRecord(service)) {
      return (
        firstText(service.title, service.name) || "Service not specified"
      );
    }

    return firstText(service) || "Service not specified";
  };

  const getProjectDetails = (order: AdminOrder): string => {
    const details = order.projectDetails;

    if (typeof details === "string") return details;

    if (isRecord(details)) {
      return firstText(details.title, details.description);
    }

    return "";
  };

  const filteredOrders = useMemo(() => {
    if (filter === "All Orders") return orders;

    return orders.filter((order) => {
      const status = getOrderStatus(order);

      if (filter === "Pending") return status === "pending";
      if (filter === "In Progress") {
        return status === "in progress" || status === "in review";
      }
      if (filter === "Completed") return status === "completed";
      if (filter === "Cancelled") return status === "cancelled";

      return true;
    });
  }, [orders, filter]);

  const pendingPayments = orders.filter(
    (order) => getPaymentStatus(order) === "pending verification"
  ).length;

  const completedOrders = orders.filter(
    (order) => getOrderStatus(order) === "completed"
  ).length;

  const currencyTotals = orders.reduce(
    (totals, order) => {
      const currency = getCurrency(order);
      totals[currency] = (totals[currency] || 0) + getOrderAmount(order);
      return totals;
    },
    {} as Record<string, number>
  );

  const getStatusStyle = (status: string) => {
    if (status === "completed") {
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
    }
    if (status === "cancelled") {
      return "bg-red-500/10 text-red-400 border-red-500/20";
    }
    if (status === "in progress" || status === "in review") {
      return "bg-blue-500/10 text-blue-400 border-blue-500/20";
    }
    return "bg-amber-500/10 text-amber-400 border-amber-500/20";
  };

  const getPaymentStyle = (status: string) => {
    if (status === "verified") {
      return "text-emerald-400";
    }
    if (status === "failed") {
      return "text-red-400";
    }
    return "text-amber-400";
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12 text-xs">
      <div className="max-w-4xl mx-auto space-y-8">

        <Link
          href="/admin"
          className="text-slate-400 hover:text-white flex items-center gap-1 bg-slate-900 w-fit px-3 py-1.5 rounded-full border border-slate-800"
        >
          <ArrowLeft size={14} /> Back to Dashboard
        </Link>

        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <ShoppingBag className="text-blue-400" /> Client Bookings & Orders
          </h1>
          <p className="text-slate-400">
            Manage service bookings and orders, verify payments, and update project status.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-slate-400">Total Orders</span>
            <p className="text-2xl font-extrabold text-white">
              {loading ? "—" : orders.length}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-slate-400">Pending Review</span>
            <p className="text-2xl font-extrabold text-amber-400">
              {loading ? "—" : pendingPayments}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1">
            <span className="text-slate-400">Completed</span>
            <p className="text-2xl font-extrabold text-emerald-400">
              {loading ? "—" : completedOrders}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
            <span className="text-slate-400">Total Pipeline Value</span>
            {loading ? (
              <p className="text-2xl font-extrabold text-blue-400">—</p>
            ) : Object.keys(currencyTotals).length === 0 ? (
              <p className="text-2xl font-extrabold text-blue-400">0</p>
            ) : (
              <div className="space-y-1">
                {Object.entries(currencyTotals).map(([currency, amount]) => (
                  <p
                    key={currency}
                    className="text-sm font-extrabold text-blue-400"
                  >
                    {formatAmount(Number(amount), currency)}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Filters and Orders */}
        <div className="space-y-4">
          {actionError && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
              {actionError}
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {["All Orders", "Pending", "In Progress", "Completed", "Cancelled"].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-xl font-bold transition-all ${
                  filter === tab
                    ? "bg-blue-600 text-white"
                    : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="p-10 rounded-3xl bg-slate-900/80 border border-slate-800 flex items-center justify-center gap-3 text-slate-400">
              <Loader2 className="w-5 h-5 animate-spin" />
              Loading orders from Firestore...
            </div>
          ) : error ? (
            <div className="p-6 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400">
              {error}
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="p-8 rounded-3xl bg-slate-900/80 border border-slate-800 text-center text-slate-400">
              <ShoppingBag className="w-9 h-9 mx-auto mb-3 text-slate-600" />
              <p className="font-bold text-white">
                {orders.length === 0 ? "No Orders Found" : "No Matching Orders"}
              </p>
              <p className="mt-2">
                {orders.length === 0
                  ? "Orders will appear here when clients submit them."
                  : "No orders match your active filter."}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredOrders.map((order) => {
                const status = getOrderStatus(order);
                const paymentStatus = getPaymentStatus(order);
                const currency = getCurrency(order);
                const amount = getOrderAmount(order);
                const email = getClientEmail(order);
                const projectDetails = getProjectDetails(order);

                return (
                  <article
                    key={order.id}
                    className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                      <div className="space-y-2">
                        <h3 className="text-base font-bold text-white flex items-center gap-2">
                          <User className="w-4 h-4 text-blue-400" />
                          {getClientName(order)}
                        </h3>

                        {email && (
                          <p className="text-slate-400 break-all">{email}</p>
                        )}

                        <p className="text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {getDateLabel(order.createdAt)}
                        </p>
                      </div>

                      {actionError && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
              {actionError}
            </div>
          )}
          <div className="flex flex-wrap gap-2">
                        <span className={`px-2.5 py-1 rounded-full border capitalize ${getStatusStyle(status)}`}>
                          {status}
                        </span>
                        <span className={`px-2.5 py-1 rounded-full border border-slate-700 bg-slate-950 capitalize ${getPaymentStyle(paymentStatus)}`}>
                          Payment: {paymentStatus}
                        </span>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3 border-t border-slate-800 pt-4">
                      <div>
                        <p className="text-slate-500 mb-1">Service</p>
                        <p className="text-slate-200 font-semibold">{getService(order)}</p>
                      </div>

                      <div>
                        <p className="text-slate-500 mb-1">Order Amount</p>
                        <p className="text-lg font-extrabold text-emerald-400">
                          {formatAmount(Number(amount), currency)}
                        </p>
                      </div>

                      {order.packageSelected && (
                        <div>
                          <p className="text-slate-500 mb-1">Package</p>
                          <p className="text-slate-200">{order.packageSelected}</p>
                        </div>
                      )}

                      {Boolean(order.payment?.method) && (
                        <div>
                          <p className="text-slate-500 mb-1 flex items-center gap-1">
                            <CreditCard className="w-3 h-3" /> Payment Method
                          </p>
                          <p className="text-slate-200 capitalize">
                            {String(order.payment?.method).replace(/_/g, " ")}
                          </p>
                        </div>
                      )}

                      {order.payment?.trxId && (
                        <div>
                          <p className="text-slate-500 mb-1">Transaction ID</p>
                          <p className="text-slate-200 break-all">{order.payment.trxId}</p>
                        </div>
                      )}

                      {projectDetails && (
                        <div className="sm:col-span-2">
                          <p className="text-slate-500 mb-1">Project Details</p>
                          <p className="text-slate-300 whitespace-pre-wrap">{projectDetails}</p>
                        </div>
                      )}

                      {(order.orderId || order.id) && (
                        <div className="sm:col-span-2">
                          <p className="text-slate-500 mb-1">Order Reference</p>
                          <p className="text-slate-400 break-all">
                            {order.orderId || order.id}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-3 border-t border-slate-800 pt-4">
                      <div className="space-y-2">
                        <label className="text-slate-400 block">Update Order Status</label>
                        <select
                          value={
                            ["pending", "in progress", "in review", "completed", "cancelled"].includes(status)
                              ? status
                              : "pending"
                          }
                          disabled={updatingId === order.id}
                          onChange={(event) =>
                            updateOrder(order, { status: event.target.value })
                          }
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 disabled:opacity-50"
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="In Review">In Review</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-slate-400 block">Update Payment Status</label>
                        <select
                          value={
                            ["pending verification", "verified", "failed"].includes(paymentStatus)
                              ? paymentStatus.replace(/ /g, "_")
                              : "pending_verification"
                          }
                          disabled={updatingId === order.id}
                          onChange={(event) =>
                            updateOrder(order, { paymentStatus: event.target.value })
                          }
                          className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-slate-200 disabled:opacity-50"
                        >
                          <option value="pending_verification">Pending Verification</option>
                          <option value="verified">Verified</option>
                          <option value="failed">Failed</option>
                        </select>
                      </div>

                      {updatingId === order.id && (
                        <p className="sm:col-span-2 text-blue-400 flex items-center gap-2">
                          <Loader2 className="w-3 h-3 animate-spin" />
                          Saving order update...
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}


