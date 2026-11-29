"use client";

import { FormEvent, useEffect, useState } from "react";
import { Star, MessageSquare, Send, ShieldCheck } from "lucide-react";

type Review = {
  id: string;
  author?: string;
  comment?: string;
  platform?: string;
  rating?: number;
  verified?: boolean;
};

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [author, setAuthor] = useState("");
  const [platform, setPlatform] = useState("Direct Client");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch("/api/reviews");

        if (!response.ok) {
          throw new Error("Unable to load reviews.");
        }

        const result = await response.json();
        setReviews(Array.isArray(result.reviews) ? result.reviews : []);
      } catch (err) {
        console.error("Reviews fetch error:", err);
        setError("Unable to load client reviews.");
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitMessage("");
    setSubmitError("");

    if (!author.trim() || !comment.trim()) {
      setSubmitError("Please complete your name and feedback.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          author,
          platform,
          rating,
          comment,
          honeypot,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Could not submit your feedback.");
      }

      setAuthor("");
      setPlatform("Direct Client");
      setRating(5);
      setComment("");
      setHoneypot("");
      setSubmitMessage(
        "Thank you! Your feedback has been submitted and is awaiting approval."
      );
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <span className="text-blue-400 text-xs uppercase tracking-widest font-bold">
            Client Testimonials
          </span>

          <h1 className="text-4xl md:text-6xl font-black mt-4">
            What Clients Say{" "}
            <span className="text-blue-500">About My Work</span>
          </h1>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            Genuine feedback and experiences from clients across projects and
            professional collaborations.
          </p>
        </div>

        {loading && (
          <div className="text-center py-16 text-blue-400 animate-pulse">
            Loading client reviews...
          </div>
        )}

        {error && (
          <div className="text-center py-16 text-red-400">{error}</div>
        )}

        {!loading && !error && reviews.length === 0 && (
          <div className="text-center py-12 mb-12 border border-slate-800 rounded-2xl bg-slate-900/50">
            <MessageSquare className="w-10 h-10 mx-auto text-slate-500 mb-4" />
            <h2 className="text-xl font-bold">Client Reviews Coming Soon</h2>
            <p className="text-slate-400 mt-3">
              Approved client feedback will appear here.
            </p>
          </div>
        )}

        {!loading && !error && reviews.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="p-7 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-500/40 transition-all"
              >
                <MessageSquare className="w-8 h-8 text-blue-400 mb-5" />

                {typeof review.rating === "number" &&
                  review.rating >= 1 &&
                  review.rating <= 5 && (
                    <div
                      className="flex gap-1 mb-4"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star
                          key={index}
                          className={`w-4 h-4 ${
                            index < review.rating!
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-slate-700"
                          }`}
                        />
                      ))}
                    </div>
                  )}

                <p className="text-slate-300 text-sm leading-7 italic whitespace-pre-wrap break-words">
                  “{review.comment || "Client feedback"}”
                </p>

                <div className="mt-6 pt-5 border-t border-slate-800">
                  <h3 className="font-bold text-white">
                    {review.author || "Client"}
                  </h3>

                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    {review.platform && (
                      <span className="text-xs text-blue-400">
                        {review.platform}
                      </span>
                    )}

                    {review.verified === true && (
                      <span className="text-xs text-emerald-400 inline-flex items-center gap-1">
                        <ShieldCheck size={13} /> Verified
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="max-w-3xl mx-auto mt-16">
          <div className="text-center mb-8">
            <span className="text-blue-400 text-xs uppercase tracking-widest font-bold">
              Share Your Experience
            </span>
            <h2 className="text-3xl md:text-4xl font-black mt-3">
              Leave a <span className="text-blue-500">Review</span>
            </h2>
            <p className="text-slate-400 mt-3">
              Worked with me? Share your experience and feedback.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-slate-900 border border-slate-800 p-6 md:p-8 space-y-6"
          >
            <div>
              <label htmlFor="review-author" className="block text-sm font-semibold text-slate-200 mb-2">
                Your Name
              </label>
              <input
                id="review-author"
                type="text"
                required
                maxLength={100}
                value={author}
                onChange={(event) => setAuthor(event.target.value)}
                placeholder="Enter your name"
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white placeholder:text-slate-500 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label htmlFor="review-platform" className="block text-sm font-semibold text-slate-200 mb-2">
                Where did we work together?
              </label>
              <select
                id="review-platform"
                value={platform}
                onChange={(event) => setPlatform(event.target.value)}
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white outline-none focus:border-blue-500"
              >
                <option>Direct Client</option>
                <option>LinkedIn</option>
                <option>Upwork</option>
                <option>Fiverr</option>
                <option>PeoplePerHour</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <span className="block text-sm font-semibold text-slate-200 mb-3">
                Your Rating
              </span>
              <div className="flex items-center gap-2" role="group" aria-label="Choose a rating">
                {Array.from({ length: 5 }, (_, index) => {
                  const value = index + 1;
                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRating(value)}
                      aria-label={`${value} star${value > 1 ? "s" : ""}`}
                      aria-pressed={rating === value}
                      className="p-1 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          value <= rating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-slate-600"
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="text-sm text-slate-400 ml-2">{rating}/5</span>
              </div>
            </div>

            <div>
              <label htmlFor="review-comment" className="block text-sm font-semibold text-slate-200 mb-2">
                Your Feedback
              </label>
              <textarea
                id="review-comment"
                required
                minLength={5}
                maxLength={2000}
                rows={5}
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Tell us about your experience..."
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white placeholder:text-slate-500 outline-none focus:border-blue-500 resize-y"
              />
              <p className="text-xs text-slate-500 text-right mt-1">
                {comment.length}/2000
              </p>
            </div>

            <div className="hidden" aria-hidden="true">
              <label htmlFor="review-website">Leave this field empty</label>
              <input
                id="review-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>

            {submitMessage && (
              <p className="text-sm text-emerald-400" role="status">
                {submitMessage}
              </p>
            )}

            {submitError && (
              <p className="text-sm text-red-400" role="alert">
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed px-6 py-3.5 font-bold text-white transition-colors"
            >
              <Send size={17} />
              {submitting ? "Submitting..." : "Submit Review"}
            </button>

            <p className="text-xs text-slate-500 text-center">
              Your review will be published after admin approval.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}