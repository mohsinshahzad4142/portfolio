
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  MessageSquare,
  Mail,
  Trash2,
  CheckCircle,
  Clock,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  status: string;
  createdAt: unknown;
}
interface AdminMessagesResponse {
  collections?: {
    collection: string;
    records?: ContactMessage[];
  }[];
}

function getMessageTimestamp(value: unknown): number {
  if (value instanceof Date) return value.getTime();

  if (typeof value === "string" || typeof value === "number") {
    const parsed = new Date(value).getTime();
    return Number.isFinite(parsed) ? parsed : 0;
  }

  if (typeof value === "object" && value !== null) {
    const timestamp = value as {
      seconds?: unknown;
      _seconds?: unknown;
      toDate?: () => Date;
    };

    if (typeof timestamp.toDate === "function") {
      const date = timestamp.toDate();
      return date instanceof Date && Number.isFinite(date.getTime())
        ? date.getTime()
        : 0;
    }

    if (typeof timestamp.seconds === "number") return timestamp.seconds * 1000;
    if (typeof timestamp._seconds === "number") return timestamp._seconds * 1000;
  }

  return 0;
}

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMessage, setSelectedMessage] =
    useState<ContactMessage | null>(null);

  useEffect(() => {
    let active = true;

    const fetchMessages = async () => {
      try {
        const response = await fetch("/api/admin/data", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(
            response.status === 401
              ? "Admin session expired. Please log in again."
              : "Could not load messages."
          );
        }

        const result = (await response.json()) as AdminMessagesResponse;
        const messageCollection = result.collections?.find(
          (item) => item.collection === "messages"
        );

        const data: ContactMessage[] = [...(messageCollection?.records ?? [])].sort(
          (a, b) =>
            getMessageTimestamp(b.createdAt) - getMessageTimestamp(a.createdAt)
        );

        if (active) {
          setMessages(data);
          setError("");
        }
      } catch (err: unknown) {
        console.error("Messages API Error:", err);
        if (active) setError(err instanceof Error ? err.message : "Could not load messages.");
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchMessages();
    const intervalId = window.setInterval(fetchMessages, 15000);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  const markAsRead = async (message: ContactMessage) => {
    const newStatus = message.status === "Read" ? "New" : "Read";

    try {
      const response = await fetch("/api/admin/data", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          collection: "messages",
          id: message.id,
          status: newStatus,
        }),
      });

      if (!response.ok) {
        throw new Error("Could not update message status. Please check admin login.");
      }

      setMessages((current) =>
        current.map((item) =>
          item.id === message.id ? { ...item, status: newStatus } : item
        )
      );

      setSelectedMessage((current) =>
        current?.id === message.id ? { ...current, status: newStatus } : current
      );
    } catch (err) {
      console.error(err);
      alert("Could not update message status.");
    }
  };

  const deleteMessage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) {
      return;
    }

    try {
      const response = await fetch("/api/admin/data", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ collection: "messages", id }),
      });

      if (!response.ok) {
        throw new Error("Could not delete message. Please check admin login.");
      }

      setMessages((current) => current.filter((message) => message.id !== id));

      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
    } catch (err) {
      console.error(err);
      alert("Could not delete message.");
    }
  };

  const unreadCount = messages.filter(
    (message) => message.status !== "Read"
  ).length;

  const formatDate = (date: unknown) => {
    const timestamp = getMessageTimestamp(date);

    if (!timestamp) return "Date unavailable";

    const parsedDate = new Date(timestamp);
    return Number.isFinite(parsedDate.getTime())
      ? parsedDate.toLocaleString()
      : "Date unavailable";
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-10">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/admin"
            className="text-slate-400 hover:text-white flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-full border border-slate-800"
          >
            <ArrowLeft size={16} />
            Back to Admin
          </Link>

          <button
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 text-slate-400 hover:text-white"
          >
            <RefreshCw size={14} />
            Refresh
          </button>
        </div>

        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <MessageSquare className="text-emerald-400" />
            Direct Messages
          </h1>
          <p className="text-slate-400 mt-2">
            Manage portfolio contact inquiries and client leads.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <p className="text-slate-400 text-sm">Total Messages</p>
            <h2 className="text-3xl font-bold mt-2">
              {messages.length}
            </h2>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <p className="text-slate-400 text-sm">Unread Messages</p>
            <h2 className="text-3xl font-bold text-emerald-400 mt-2">
              {unreadCount}
            </h2>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="p-4 bg-red-950/40 border border-red-800 rounded-xl text-red-300">
            <AlertCircle className="inline mr-2" size={18} />
            {error}
            <p className="text-xs mt-2">
              Check Firestore security rules and Firebase configuration.
            </p>
          </div>
        )}

        {/* Messages */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-20 text-slate-400">
              <RefreshCw className="animate-spin mx-auto mb-4" size={28} />
              Loading messages...
            </div>
          ) : messages.length === 0 && !error ? (
            <div className="text-center py-20 bg-slate-900 rounded-2xl border border-slate-800">
              <MessageSquare
                size={40}
                className="mx-auto text-slate-600 mb-4"
              />
              <h3 className="text-lg font-bold">No Messages Yet</h3>
              <p className="text-slate-400 mt-2">
                Contact form submissions will appear here.
              </p>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`bg-slate-900 border rounded-2xl p-5 md:p-6 ${
                  message.status === "Read"
                    ? "border-slate-800"
                    : "border-emerald-900/70"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">

                  {/* Message details */}
                  <div className="flex-1 space-y-3 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs font-bold px-3 py-1 rounded-full ${
                          message.status === "Read"
                            ? "bg-slate-800 text-slate-400"
                            : "bg-emerald-950 text-emerald-400"
                        }`}
                      >
                        {message.status === "Read" ? "Read" : "New Inquiry"}
                      </span>

                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock size={12} />
                        {formatDate(message.createdAt)}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      {message.name}
                    </h3>

                    <a
                      href={`mailto:${message.email}`}
                      className="text-blue-400 hover:text-blue-300 text-sm break-all"
                    >
                      {message.email}
                    </a>

                    <p className="text-slate-300 whitespace-pre-wrap break-words leading-relaxed">
                      {message.message}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2 w-full md:w-48 shrink-0">
                    <a
                      href={`mailto:${message.email}?subject=${encodeURIComponent("Re: Your Portfolio Inquiry")}`}
                      className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-xl text-sm font-medium"
                    >
                      <Mail size={15} />
                      Reply
                    </a>

                    <button
                      onClick={() => markAsRead(message)}
                      className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-xl text-sm"
                    >
                      <CheckCircle size={15} />
                      {message.status === "Read"
                        ? "Mark Unread"
                        : "Mark Read"}
                    </button>

                    <button
                      onClick={() => deleteMessage(message.id)}
                      className="flex items-center justify-center gap-2 bg-red-950/50 hover:bg-red-900 text-red-400 px-4 py-2 rounded-xl text-sm"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </main>
  );
}

