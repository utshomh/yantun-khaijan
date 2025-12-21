"use client";

import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddFeedback() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);
    setError("");

    try {
      await axios.post("/api/feedbacks", { message });
      router.refresh();
      setMessage("");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to submit feedback");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-sm flex flex-col gap-2 p-4 bg-base-200 rounded shadow"
    >
      <textarea
        className="p-2 rounded border border-border focus:outline-none focus:ring-2 focus:ring-accent"
        placeholder="Write your feedback..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={3}
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button type="submit" disabled={loading} className="btn w-32 self-end">
        {loading ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
