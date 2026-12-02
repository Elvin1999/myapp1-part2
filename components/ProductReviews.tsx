"use client";

import { Review } from "@/types/review";
import { FormEvent, useState } from "react";

export default function ProductReviews() {
  const [reviews, setReviews] = useState<Review[]>([]);

  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);

  const averageRating = reviews.length
    ? reviews.reduce((total, review) => total + review.rating, 0) /
      reviews.length
    : 0;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!author.trim() || !message.trim() || rating === 0) {
      return;
    }

    const newReview: Review = {
      id: crypto.randomUUID(),
      author: author.trim(),
      message: message.trim(),
      rating,
      helpfull: 0,
      voted: false,
    };

    setReviews((prev) => [newReview, ...prev]);

    setAuthor("");
    setMessage("");
    setRating(0);
  }

  function voteHelpful(id: string) {
    setReviews((prev) =>
      prev.map((review) => {
        if (review.id !== id) {
          return review;
        }

        return {
          ...review,
          helpfull: review.voted ? review.helpfull - 1 : review.helpfull + 1,
          voted: !review.voted,
        };
      }),
    );
  }

  return (
    <section className="mt-10 space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Customer Reviews</h2>

        <p className="mt-2 text-yellow-400">
          ★ {averageRating.toFixed(1)} / 5 ({reviews.length} reviews)
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-xl bg-slate-800 p-6"
      >
        <input
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          placeholder="Your name"
          required
          maxLength={60}
          className="w-full rounded-lg bg-slate-700 p-3"
        />

        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Write your comment..."
          required
          maxLength={500}
          className="min-h-28 w-full rounded-lg
                               bg-slate-700 p-3"
        />

        <div>
          <p className="mb-2">Your rating</p>

          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                aria-label={`Rate ${star} stars`}
                aria-pressed={rating === star}
                onClick={() => setRating(star)}
                className={`text-3xl ${
                  star <= rating ? "text-yellow-400" : "text-slate-500"
                }`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!author.trim() || !message.trim() || rating === 0}
          className="rounded-lg bg-blue-600 px-6 py-3
                               disabled:opacity-50"
        >
          Post Comment
        </button>
      </form>

      {reviews.length === 0 && (
        <p className="text-slate-400">
          No reviews yet. Be the first to write one!
        </p>
      )}

      {reviews.map((review) => (
        <article
          key={review.id}
          className="rounded-xl border border-slate-700 p-5"
        >
          <h3 className="font-bold">{review.author}</h3>

          <p className="my-2 text-yellow-400">
            {"★".repeat(review.rating)}
            {"☆".repeat(5 - review.rating)}
          </p>

          <p className="text-slate-300">{review.message}</p>

          <button
            type="button"
            aria-pressed={review.voted}
            onClick={() => voteHelpful(review.id)}
            className={`mt-4 rounded-lg px-4 py-2 ${
              review.voted ? "bg-blue-600" : "bg-slate-700"
            }`}
          >
            👍 Helpful ({review.helpfull})
          </button>
        </article>
      ))}
    </section>
  );
}
