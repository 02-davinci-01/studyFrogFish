"use client";

import { useState } from "react";
import LoadingScreen from "./LoadingScreen";

interface Resource {
  label: string;
  url: string;
  type: string;
  note: string;
}

interface Section {
  title: string;
  time?: string;
  why: string;
  resources?: Resource[];
  tasks?: string[];
  recommendation?: string;
  conceptToUnderstand?: string;
  briefMe?: string;
}

interface Day {
  day: number;
  title: string;
  subtitle: string;
  timeEstimate: string;
  color: string;
  accent: string;
  sections: Section[];
}

const DAYS: Day[] = [
  {
    day: 0,
    title: "Conceptual Foundation",
    subtitle: "Understand the theory before touching code",
    timeEstimate: "5–6 hours",
    color: "#E8D5B7",
    accent: "#8B6914",
    sections: [
      {
        title: "Vectors & Embeddings — Build Geometric Intuition",
        time: "~90 min",
        why: "Embeddings ARE the semantic layer. If you don't deeply understand what a vector space represents and why cosine similarity works, every architectural decision downstream will be guesswork. This isn't optional theory — it's the mental model you'll use when debugging why recommendations feel off.",
        resources: [
          {
            label: "3Blue1Brown — Essence of Linear Algebra (Ch 1, 9)",
            url: "https://www.3blue1brown.com/topics/linear-algebra",
            type: "video",
            note: "Watch Ch 1 (Vectors) and Ch 9 (Dot Products & Duality). These two give you the geometric intuition for why cosine similarity measures 'direction of meaning'. ~30 min total.",
          },
          {
            label: "3Blue1Brown — But what is a GPT? (Embeddings section)",
            url: "https://www.3blue1brown.com/lessons/gpt/",
            type: "video",
            note: "The first 15 minutes explain how words become vectors and why directions in embedding space encode semantic meaning. This connects the linear algebra to your actual use case.",
          },
          {
            label: "Cosine Similarity Explained — Intuitively and Practically",
            url: "https://dev.to/obrutus/cosine-similarity-explained-intuitively-and-practically-44md",
            type: "read",
            note: "Short, practical walkthrough with code. Solidifies the math → code bridge.",
          },
          {
            label: "Google ML — Measuring Similarity from Embeddings",
            url: "https://developers.google.com/machine-learning/clustering/dnn-clustering/supervised-similarity",
            type: "read",
            note: "Dot product vs cosine vs euclidean — when to use each. Critical for your pgvector index choice.",
          },
        ],
      },
      {
        title: "Recommendation Systems — The Architecture That Matters",
        time: "~90 min",
        why: "Your system is a recommendation engine. Google's free course teaches the exact 3-stage architecture (candidate generation → scoring → re-ranking) that maps directly to your retrieval → ranking → Claude pipeline. This is the single most important conceptual framework for your project.",
        resources: [
          {
            label: "Google ML — Recommendation Systems (Full Course)",
            url: "https://developers.google.com/machine-learning/recommendation",
            type: "course",
            note: "FREE, ~4 hrs estimated but you can skim. Focus on: Overview/Types, Content-Based Filtering, Collaborative Filtering Basics, and the Candidate Generation sections. Skip the TensorFlow labs.",
          },
          {
            label: "Content-Based Filtering — Basics",
            url: "https://developers.google.com/machine-learning/recommendation/content-based/basics",
            type: "read",
            note: "This IS your MVP approach. Users have interest vectors, content has feature vectors, dot product scores them. Read carefully.",
          },
          {
            label: "Content-Based Filtering — Advantages & Disadvantages",
            url: "https://developers.google.com/machine-learning/recommendation/content-based/summary",
            type: "read",
            note: "Key insight: content-based can't expand beyond existing interests. This is why your system needs a novelty/exploration score.",
          },
          {
            label: "Recommendation System Overview — 3-Stage Architecture",
            url: "https://developers.google.com/machine-learning/recommendation/overview/types",
            type: "read",
            note: "Candidate generation → scoring → re-ranking. Your system: pgvector retrieval → signal scoring function → Claude re-ranking. Same pattern, different tools.",
          },
        ],
      },
      {
        title: "pgvector — Your Semantic Storage Layer",
        time: "~60 min",
        why: "pgvector turns Postgres into a vector database. You need to understand: how to create vector columns, which index to use (HNSW vs IVFFlat), and how to write similarity queries. This is the infrastructure that makes semantic retrieval possible.",
        resources: [
          {
            label: "Supabase — Storing OpenAI Embeddings in Postgres",
            url: "https://supabase.com/blog/openai-embeddings-postgres-vector",
            type: "read",
            note: "The definitive practical tutorial. Schema design, vector columns, similarity functions, indexing. Even if you don't use Supabase, the Postgres patterns are identical.",
          },
          {
            label: "Supabase Docs — pgvector Extension",
            url: "https://supabase.com/docs/guides/database/extensions/pgvector",
            type: "docs",
            note: "Reference doc. Covers HNSW vs IVFFlat indexing, filtering gotchas, and performance tuning.",
          },
          {
            label: "pgvector Guide — Setup, Tuning, and Vector Search",
            url: "https://dbadataverse.com/tech/postgresql/2025/12/pgvector-postgresql-vector-database-guide",
            type: "read",
            note: "Production-focused. Covers ef_search tuning, partitioning, vacuum strategies. Skim for now, reference when building.",
          },
          {
            label: "Embeddings and pgvector with Gemini (DEV.to)",
            url: "https://dev.to/googleai/a-guide-to-embeddings-and-pgvector-df0",
            type: "read",
            note: "Recent (March 2026), shows the full flow: generate embedding → store → query. Good code examples.",
          },
        ],
      },
      {
        title: "Embedding Model Choice — A Practical Decision",
        time: "~30 min",
        why: "You need to pick an embedding provider before Day 1 of building. This isn't a deep research task — it's a pragmatic decision. For your MVP, the main criteria are: quality on technical content, cost, and ease of integration.",
        resources: [
          {
            label: "Text Embedding Models Compared 2026 (PE Collective)",
            url: "https://pecollective.com/tools/text-embedding-models-compared/",
            type: "read",
            note: "Best single comparison. Key takeaway: OpenAI text-embedding-3-small ($0.02/1M tokens) is the safe default. Voyage AI leads benchmarks for retrieval. Jina v3 is the dark horse at same price as OpenAI but higher MTEB scores.",
          },
          {
            label: "Voyage 3.5 vs OpenAI vs Cohere — Deep Comparison",
            url: "https://www.buildmvpfast.com/blog/best-embedding-model-comparison-voyage-openai-cohere-2026",
            type: "read",
            note: "Voyage 4's shared embedding space is interesting — embed docs with the large model, queries with the lite model, same vector space. Worth knowing even if you start with OpenAI.",
          },
        ],
        recommendation:
          "For MVP: go with OpenAI text-embedding-3-small (1536 dims, $0.02/1M tokens). Widely supported, dead simple API, good enough for technical content. Swap to Voyage later if retrieval quality needs improvement.",
      },
      {
        title: "Context Assembly & Prompt Engineering for Claude",
        time: "~60 min",
        why: "The quality of Claude's output is entirely determined by the context you assemble. This is the art of your system — what goes into the prompt, how it's structured, and what you ask Claude to return.",
        resources: [
          {
            label: "Anthropic — Prompting Best Practices (Official)",
            url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices",
            type: "docs",
            note: "THE reference. Focus on: XML tag structuring for separating data from instructions, few-shot examples for output format, and the extended thinking section. This is how you'll structure the recommendation prompt.",
          },
          {
            label: "Anthropic — Prompt Engineering Overview",
            url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview",
            type: "docs",
            note: "Start here if you haven't read it. Covers the fundamentals: be clear, use examples, chain of thought.",
          },
          {
            label: "XML Tag Structuring for Stable LLM Outputs",
            url: "https://zenn.dev/tsuboi/articles/da19549dbdc6de?locale=en",
            type: "read",
            note: "Practical patterns: using XML tags to isolate data from instructions, controlling output format, RAG boundaries. Directly applicable to your context assembly pipeline.",
          },
        ],
      },
    ],
  },
  {
    day: 1,
    title: "Schema + Ingestion + Embeddings",
    subtitle: "Build the data foundation",
    timeEstimate: "Full day",
    color: "#D5E8D4",
    accent: "#2D6A2E",
    sections: [
      {
        title: "Morning — Postgres Schema with pgvector",
        time: "~3 hrs",
        why: "The schema is the skeleton of your semantic layer. Get it right and everything else slots in. Get it wrong and you'll be migrating mid-sprint.",
        tasks: [
          "Set up Postgres locally with pgvector extension enabled",
          "Create the core tables: users, user_profiles (JSONB for topic scores), content_items (with vector column), newsletter_issues, recommendations, feedback",
          "Design the user_profiles JSONB schema: topic_interests (map of topic → score), skill_levels, content_preferences, temporal_context",
          "Create HNSW index on content_items.embedding for cosine similarity",
          "Write a match_content Postgres function that takes a query vector and returns top-N by cosine similarity with metadata filtering",
        ],
        briefMe:
          "Share your schema SQL and the match_content function. I'll review the index choice, JSONB structure, and query patterns.",
      },
      {
        title: "Afternoon — Content Ingestion + Embedding Pipeline",
        time: "~4 hrs",
        why: "Your system needs content to recommend. Build a simple ingestion script that pulls from HN/RSS, generates embeddings, and stores everything with proper metadata.",
        tasks: [
          "Write an ingestion script: pull from HN API (top/best stories), parse title + URL + metadata",
          "Add 2-3 RSS feeds for technical blogs (your actual reading sources)",
          "For each content item: generate a text representation (title + description + tags), call embedding API, store vector + metadata in content_items",
          "Tag each item with topics (use Claude for initial tagging if needed, or simple keyword matching)",
          "Seed ~200-300 items to have a meaningful content pool",
        ],
        briefMe:
          "Share your ingestion code + a sample of what's in the DB. I want to see the text you're embedding (title only? title + description? full content?) — this choice matters enormously for retrieval quality.",
      },
    ],
  },
  {
    day: 2,
    title: "Retrieval + Scoring + Claude Integration",
    subtitle: "The core recommendation engine",
    timeEstimate: "Full day",
    color: "#DAE8FC",
    accent: "#1A5276",
    sections: [
      {
        title: "Morning — Retrieval & Signal Scoring",
        time: "~4 hrs",
        why: "This is the heart of the semantic layer. You're building the pipeline that takes a user profile and returns ranked content candidates BEFORE Claude ever sees them.",
        tasks: [
          "Build the candidate retrieval function: generate user interest embedding from profile, query pgvector for top-50 semantically similar items",
          "Implement the composite scoring function with weighted signals: semantic_similarity × 0.35, topic_interest_score × 0.25, difficulty_fit × 0.15, novelty × 0.10, format_preference × 0.10, recency × 0.05",
          "Add a diversity enforcer: cap at 3 items per topic in the final top-20",
          "Filter out already-seen content using reading history",
          "Test: run the pipeline for YOUR profile and inspect the top-20. Are they good?",
        ],
        briefMe:
          "Share the top-20 candidates with their composite scores and the breakdown of each signal. I'll help you tune the weights.",
      },
      {
        title: "Afternoon — Claude Context Assembly & Generation",
        time: "~4 hrs",
        why: "Now you assemble the context window and let Claude do the final reasoning. The prompt design here is what separates 'list of links' from 'personalized learning companion'.",
        tasks: [
          "Build the context assembly function: structured user profile + recent feedback patterns + the 20 pre-scored candidates with metadata",
          "Design the Claude prompt: system prompt defines the role (learning recommendation engine), user message contains the assembled context in XML tags, request structured JSON output (ranked items with personalized summaries + relevance explanations)",
          "Implement the Claude API call with proper error handling",
          "Parse Claude's response into your newsletter_issues + recommendations tables",
          "Test: generate your first real newsletter. Read every recommendation. Is it generic or precise?",
        ],
        briefMe:
          "Share your full Claude prompt (system + user message) and the generated newsletter output. This is where we'll iterate the most — prompt engineering is the highest-leverage tuning.",
      },
    ],
  },
  {
    day: 3,
    title: "Feedback Loop + Profile Evolution",
    subtitle: "Make the system learn",
    timeEstimate: "Full day",
    color: "#FFF2CC",
    accent: "#B8860B",
    sections: [
      {
        title: "Morning — Feedback System + EMA Updates",
        time: "~4 hrs",
        why: "The feedback loop is what makes your system adaptive rather than static. The exponential moving average (EMA) is the core algorithm that balances stability with responsiveness.",
        tasks: [
          "Build the feedback API: accept Low/Medium/High ratings per recommendation",
          "Implement EMA-based topic score updates: new_score = α × feedback_signal + (1 - α) × old_score, where α = 0.2 and feedback_signal maps to HIGH=1.0, MEDIUM=0.5, LOW=0.0",
          "Add confidence tracking: topics with more feedback signals have higher confidence (affects how much weight they get in scoring)",
          "Implement difficulty drift detection: if user consistently rates HIGH on advanced content, shift their difficulty preference ceiling up",
          "Detect topic saturation: 3+ HIGH ratings on same topic → trigger diversification in next retrieval",
          "Detect emerging interests: first HIGH on a new topic → flag for exploration in next cycle",
        ],
        conceptToUnderstand:
          "Exponential Moving Average: EMA gives more weight to recent observations while retaining memory of the past. α (smoothing factor) controls how fast the system forgets old data. α=0.2 means 'keep 80% of the old belief, incorporate 20% of the new signal.' This prevents a single bad rating from destroying a topic's score while still being responsive to genuine interest shifts.",
        briefMe:
          "Share your EMA implementation and run a simulation: start with a flat profile, submit 10 ratings, show me the profile evolution after each one.",
      },
      {
        title: "Afternoon — Profile Re-embedding + Second Generation",
        time: "~4 hrs",
        why: "After feedback, the user's interest profile has changed. The system needs to re-embed the updated profile and generate an improved newsletter.",
        tasks: [
          "Implement profile re-embedding: convert the updated JSONB profile (with new topic scores) into a natural language description, generate a new embedding",
          "Store the profile embedding history (for tracking drift over time)",
          "Run the full loop: updated profile → re-embed → retrieve new candidates → score → Claude generation → compare with first newsletter",
          "Build a simple profile diff view: what changed between generation 1 and generation 2",
          "Wire up a basic UI: newsletter view + rating buttons + profile dashboard showing topic scores",
        ],
        briefMe:
          "Share the before/after profiles and the two newsletters side by side. I want to see if the feedback actually changed the recommendations in the direction you expected.",
      },
    ],
  },
  {
    day: 4,
    title: "Polish + Deploy + Test the Loop",
    subtitle: "Ship it for yourself",
    timeEstimate: "Full day",
    color: "#E1D5E7",
    accent: "#6C3483",
    sections: [
      {
        title: "Morning — End-to-End Loop Testing",
        time: "~3 hrs",
        why: "The system needs to survive contact with real data and real preferences. Stress-test the full loop and fix the weak points.",
        tasks: [
          "Run 3 full generation-feedback-regeneration cycles",
          "Tune the scoring weights based on observed quality",
          "Tune the Claude prompt based on output quality (are summaries useful? are explanations of relevance accurate?)",
          "Test edge cases: what happens with an empty feedback history? what about a brand new topic?",
          "Add a 'regenerate' button that re-runs the pipeline on demand",
        ],
      },
      {
        title: "Afternoon — Deploy & Ship",
        time: "~4 hrs",
        why: "Get it running on real infrastructure so you can use it next week.",
        tasks: [
          "Deploy Postgres to Neon (free tier, pgvector supported) or Supabase",
          "Deploy Next.js to Vercel",
          "Set up env vars: embedding API key, Claude API key, database URL",
          "Seed your production content pool (run ingestion against real feeds)",
          "Generate your first production newsletter for next week",
          "Set up a simple cron or manual trigger for weekly generation",
        ],
        briefMe:
          "Share the deployed URL and your first real newsletter. We'll debrief and plan the product phase: auth, multi-user, email delivery, automated ingestion, and the beautiful UI.",
      },
    ],
  },
];

const RESOURCE_TYPES: Record<string, { icon: string; label: string }> = {
  video: { icon: "▶", label: "Video" },
  read: { icon: "◉", label: "Read" },
  course: { icon: "◈", label: "Course" },
  docs: { icon: "◆", label: "Docs" },
};

export default function StudyPlan() {
  const [loading, setLoading] = useState(true);
  const [visible, setVisible] = useState(false);
  const [activeDay, setActiveDay] = useState(0);
  const [completedItems, setCompletedItems] = useState<Record<string, boolean>>(
    {},
  );

  const toggleComplete = (key: string) => {
    setCompletedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const currentDay = DAYS[activeDay];

  const totalResources = DAYS.reduce(
    (acc, d) =>
      acc +
      d.sections.reduce(
        (a, s) => a + (s.resources?.length || 0) + (s.tasks?.length || 0),
        0,
      ),
    0,
  );
  const completedCount = Object.values(completedItems).filter(Boolean).length;

  if (loading) {
    return (
      <LoadingScreen
        onFinish={() => {
          setLoading(false);
          // Trigger fade-in after loading screen is removed
          setTimeout(() => setVisible(true), 50);
        }}
      />
    );
  }

  return (
    <div
      style={{
        fontFamily: "'IBM Plex Mono', 'JetBrains Mono', monospace",
        background: "#0A0A0A",
        color: "#E8E6E3",
        minHeight: "100vh",
        padding: "24px 16px",
        maxWidth: 840,
        margin: "0 auto",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.8s ease",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div
          style={{
            fontSize: 10,
            letterSpacing: 4,
            color: "#8B6914",
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          Semantic Layer Architecture
        </div>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 700,
            lineHeight: 1.2,
            margin: 0,
            color: "#F5F0E8",
          }}
        >
          4-Day Study + Build Plan
        </h1>
        <p
          style={{
            fontSize: 13,
            color: "#888",
            marginTop: 8,
            lineHeight: 1.5,
          }}
        >
          Embeddings → Retrieval → Scoring → Claude Context Assembly → Feedback
          Loop → Profile Evolution
        </p>

        {/* Progress */}
        <div
          style={{
            marginTop: 16,
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              flex: 1,
              height: 3,
              background: "#1A1A1A",
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${(completedCount / totalResources) * 100}%`,
                height: "100%",
                background: currentDay.accent,
                transition: "width 0.3s ease",
              }}
            />
          </div>
          <span style={{ fontSize: 11, color: "#666" }}>
            {completedCount}/{totalResources}
          </span>
        </div>
      </div>

      {/* Day Tabs */}
      <div
        style={{
          display: "flex",
          gap: 4,
          marginBottom: 24,
          overflowX: "auto",
          paddingBottom: 4,
        }}
      >
        {DAYS.map((d, i) => (
          <button
            key={i}
            onClick={() => setActiveDay(i)}
            style={{
              background: activeDay === i ? d.accent + "22" : "#111",
              border: `1px solid ${activeDay === i ? d.accent : "#222"}`,
              color: activeDay === i ? d.color : "#666",
              padding: "8px 14px",
              borderRadius: 6,
              cursor: "pointer",
              fontSize: 12,
              fontFamily: "inherit",
              whiteSpace: "nowrap",
              transition: "all 0.2s ease",
            }}
          >
            {d.day === 0 ? "Day 0" : `Day ${d.day}`}
          </button>
        ))}
      </div>

      {/* Day Content */}
      <div
        style={{
          borderLeft: `2px solid ${currentDay.accent}33`,
          paddingLeft: 20,
        }}
      >
        <div style={{ marginBottom: 24 }}>
          <h2
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: currentDay.color,
              margin: 0,
            }}
          >
            {currentDay.title}
          </h2>
          <p
            style={{
              fontSize: 13,
              color: "#888",
              margin: "4px 0 0",
            }}
          >
            {currentDay.subtitle} · {currentDay.timeEstimate}
          </p>
        </div>

        {currentDay.sections.map((section, si) => (
          <div
            key={si}
            style={{
              marginBottom: 28,
              background: "#111",
              borderRadius: 8,
              padding: 20,
              border: "1px solid #1A1A1A",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 8,
              }}
            >
              <h3
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#E8E6E3",
                  margin: 0,
                  lineHeight: 1.4,
                }}
              >
                {section.title}
              </h3>
              {section.time && (
                <span
                  style={{
                    fontSize: 11,
                    color: currentDay.accent,
                    whiteSpace: "nowrap",
                    marginLeft: 12,
                  }}
                >
                  {section.time}
                </span>
              )}
            </div>

            <p
              style={{
                fontSize: 12,
                color: "#999",
                lineHeight: 1.6,
                margin: "0 0 16px",
              }}
            >
              {section.why}
            </p>

            {section.recommendation && (
              <div
                style={{
                  background: currentDay.accent + "11",
                  border: `1px solid ${currentDay.accent}33`,
                  borderRadius: 6,
                  padding: "10px 14px",
                  marginBottom: 16,
                  fontSize: 12,
                  color: currentDay.color,
                  lineHeight: 1.5,
                }}
              >
                ⟶ {section.recommendation}
              </div>
            )}

            {section.conceptToUnderstand && (
              <div
                style={{
                  background: "#0D0D0D",
                  border: `1px solid ${currentDay.accent}33`,
                  borderRadius: 6,
                  padding: "12px 14px",
                  marginBottom: 16,
                  fontSize: 12,
                  color: "#BBB",
                  lineHeight: 1.6,
                }}
              >
                <span style={{ color: currentDay.accent, fontWeight: 600 }}>
                  Concept:{" "}
                </span>
                {section.conceptToUnderstand}
              </div>
            )}

            {/* Resources */}
            {section.resources?.map((r, ri) => {
              const key = `${activeDay}-${si}-r-${ri}`;
              const done = completedItems[key];
              const typeInfo = RESOURCE_TYPES[r.type] || RESOURCE_TYPES.read;
              return (
                <div
                  key={ri}
                  style={{
                    display: "flex",
                    gap: 12,
                    marginBottom: 12,
                    opacity: done ? 0.5 : 1,
                    transition: "opacity 0.2s ease",
                  }}
                >
                  <button
                    onClick={() => toggleComplete(key)}
                    style={{
                      width: 18,
                      height: 18,
                      minWidth: 18,
                      marginTop: 2,
                      borderRadius: 3,
                      border: `1px solid ${done ? currentDay.accent : "#333"}`,
                      background: done
                        ? currentDay.accent + "44"
                        : "transparent",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 10,
                      color: done ? currentDay.color : "transparent",
                    }}
                  >
                    ✓
                  </button>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginBottom: 2,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 9,
                          color: currentDay.accent,
                          background: currentDay.accent + "11",
                          padding: "1px 6px",
                          borderRadius: 3,
                          letterSpacing: 1,
                          textTransform: "uppercase",
                        }}
                      >
                        {typeInfo.icon} {typeInfo.label}
                      </span>
                    </div>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: 13,
                        color: currentDay.color,
                        textDecoration: "none",
                        lineHeight: 1.4,
                        display: "block",
                        marginBottom: 2,
                      }}
                    >
                      {r.label} ↗
                    </a>
                    <p
                      style={{
                        fontSize: 11,
                        color: "#777",
                        margin: 0,
                        lineHeight: 1.5,
                      }}
                    >
                      {r.note}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Tasks */}
            {section.tasks?.map((t, ti) => {
              const key = `${activeDay}-${si}-t-${ti}`;
              const done = completedItems[key];
              return (
                <div
                  key={ti}
                  style={{
                    display: "flex",
                    gap: 12,
                    marginBottom: 10,
                    opacity: done ? 0.5 : 1,
                    transition: "opacity 0.2s ease",
                  }}
                >
                  <button
                    onClick={() => toggleComplete(key)}
                    style={{
                      width: 18,
                      height: 18,
                      minWidth: 18,
                      marginTop: 1,
                      borderRadius: 3,
                      border: `1px solid ${done ? currentDay.accent : "#333"}`,
                      background: done
                        ? currentDay.accent + "44"
                        : "transparent",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 10,
                      color: done ? currentDay.color : "transparent",
                    }}
                  >
                    ✓
                  </button>
                  <p
                    style={{
                      fontSize: 12,
                      color: "#CCC",
                      margin: 0,
                      lineHeight: 1.5,
                      textDecoration: done ? "line-through" : "none",
                    }}
                  >
                    {t}
                  </p>
                </div>
              );
            })}

            {/* Brief Me */}
            {section.briefMe && (
              <div
                style={{
                  marginTop: 16,
                  padding: "10px 14px",
                  background: "#0A0A0A",
                  borderRadius: 6,
                  border: `1px dashed ${currentDay.accent}44`,
                  fontSize: 11,
                  color: "#999",
                  lineHeight: 1.5,
                }}
              >
                <span style={{ color: currentDay.accent }}>◎ Brief me: </span>
                {section.briefMe}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: 32,
          padding: "16px 20px",
          background: "#111",
          borderRadius: 8,
          border: "1px solid #1A1A1A",
          fontSize: 12,
          color: "#777",
          lineHeight: 1.6,
        }}
      >
        <span style={{ color: "#8B6914", fontWeight: 600 }}>After Day 4: </span>
        You'll have a working recommendation engine running the full loop for
        yourself. The product phase (auth, multi-user, email, automated
        ingestion, beautiful UI) is additive — the semantic layer you built IS
        the product. Everything else is distribution.
      </div>
    </div>
  );
}
