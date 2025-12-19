"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search as SearchIcon } from "lucide-react";

export default function Search() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [query, setQuery] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    params.set("search", query);
    router.push(`?${params}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm flex items-center gap-2 bg-base-200 border border-border rounded p-2"
    >
      <input
        type="text"
        placeholder="Search food..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 ml-1 bg-transparent outline-none text-sm text-primary placeholder:text-secondary"
      />

      <button type="submit" className="btn btn-sm" aria-label="Search">
        <SearchIcon className="w-5" />
      </button>
    </form>
  );
}
