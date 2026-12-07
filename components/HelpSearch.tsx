"use client";

import { useMemo, useState, type ReactNode } from "react";

export type HelpItem = {
  question: string;
  answer: string;
  category: string;
};

// Filters the help answers as the reader types. With no search text, the topics are shown as they are.
export default function HelpSearch({ items, children }: { items: HelpItem[]; children: ReactNode }) {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!term) return [];
    return items.filter((item) => `${item.question} ${item.answer}`.toLowerCase().includes(term));
  }, [items, term]);

  return (
    <>
      <div className="help-page">
        <div className="help-search">
          <label htmlFor="help-search-input" className="sr-only">
            Search the help answers
          </label>
          <input
            id="help-search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search, for example “blue tick” or “refund”"
            autoComplete="off"
          />
        </div>
      </div>

      {term ? (
        <div className="help-page">
          <p className="muted" aria-live="polite">
            {results.length === 0
              ? `No answers match “${query.trim()}”. Try another word, or contact us below.`
              : `${results.length} ${results.length === 1 ? "answer" : "answers"} for “${query.trim()}”`}
          </p>
          <div className="faq-list">
            {results.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      ) : (
        children
      )}
    </>
  );
}
