const { createClient } = require('@supabase/supabase-js')
require('dotenv').config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase env vars in .env.local')
  process.exit(1)
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey)

async function publishBlog() {
  const title = "Building AI-Powered Web Applications with Next.js 15, React 19, and Gemini API in 2026: The Complete Developer Blueprint"
  const slug = "building-ai-powered-web-apps-nextjs-15-react-19-gemini-2026"

  // Check duplicate
  const { data: existing } = await supabaseAdmin
    .from('blogs')
    .select('id')
    .eq('slug', slug)
    .maybeSingle()

  if (existing) {
    console.log(`Blog with slug "${slug}" already exists in Supabase. Updating content...`)
  }

  const now = new Date().toISOString()

  const content = `## Introduction

The software development industry in 2026 has witnessed a massive convergence between full-stack web architectures and Generative Artificial Intelligence (AI). Building modern web applications is no longer confined to traditional CRUD operations. Today, developers are tasked with delivering context-aware, real-time AI capabilities—from intelligent search engines and dynamic content summarizers to full-scale AI coding assistants and interactive automated workflows.

Combining **Next.js 15 App Router**, **React 19 Server Components**, and Google's **Gemini API** provides full-stack developers with an unprecedented toolkit for constructing high-performance, secure, and scalable AI applications.

In this comprehensive guide, we unpack the end-to-end architecture, implementation patterns, security guardrails, and SEO strategies necessary to build enterprise-grade AI web applications in 2026.

---

## Table of Contents

1. [Architectural Overview: Next.js 15, React 19 & Gemini API](#architectural-overview-nextjs-15-react-19--gemini-api)
2. [Securing AI Credentials with Server Actions & Edge Route Handlers](#securing-ai-credentials-with-server-actions--edge-route-handlers)
3. [Streaming Real-Time AI Responses with ReadableStream](#streaming-real-time-ai-responses-with-readablestream)
4. [Structured JSON Outputs and Prompt Engineering with Gemini](#structured-json-outputs-and-prompt-engineering-with-gemini)
5. [Performance Optimization & Core Web Vitals for AI Apps](#performance-optimization--core-web-vitals-for-ai-apps)
6. [Real-World Enterprise Applications at DevForDevs](#real-world-enterprise-applications-at-devfordevs)
7. [Security & Rate-Limiting Guardrails](#security--rate-limiting-guardrails)
8. [Frequently Asked Questions](#frequently-asked-questions)
9. [Summary & Next Steps](#summary--next-steps)

---

## Architectural Overview: Next.js 15, React 19 & Gemini API

To deliver instant, latency-sensitive AI interactions without compromising user experience, full-stack engineers must leverage the server-first rendering model introduced in Next.js 15 and React 19.

### Key Architectural Layers

1. **React 19 Server Components (RSC):** Enables pre-rendering dynamic AI-generated views on the server, eliminating heavy client-side JavaScript bundles and maximizing initial page load speeds.
2. **Next.js 15 App Router & Async Request APIs:** Provides non-blocking server execution for accessing headers, cookies, and search parameters safely inside async components.
3. **Gemini API Integration:** Utilizing Google's high-speed Gemini Flash models for low-latency text, vision, and multi-modal inference tasks.
4. **Supabase Database:** Stores user history, cache keys, token analytics, and generated metadata with strict Row Level Security (RLS).

---

## Securing AI Credentials with Server Actions & Edge Route Handlers

One of the most critical security vulnerabilities in AI web development is exposing API keys (such as \`GEMINI_API_KEY\`) to the client browser. Never invoke AI SDKs directly from client-side \`useEffect\` or button event handlers.

### Production Pattern: Isolated Server Action

By leveraging React 19 Server Actions, all AI SDK execution occurs strictly within the server environment:

\`\`\`typescript
'use server'

import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export async function generateContentSummary(userPrompt: string) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
    const result = await model.generateContent(userPrompt)
    const response = await result.response
    return { success: true, text: response.text() }
  } catch (error: any) {
    console.error('[Gemini Action Error]:', error.message)
    return { success: false, error: 'Failed to generate content' }
  }
}
\`\`\`

---

## Streaming Real-Time AI Responses with ReadableStream

For long-form content generation or chat interfaces, waiting for the full response can introduce 3-5 seconds of latency. Streaming token by token ensures users see immediate feedback.

### Edge Route Handler for Streaming

Using Next.js 15 Route Handlers with Web Streams:

\`\`\`typescript
import { NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

export const runtime = 'edge'

export async function POST(req: Request) {
  const { prompt } = await req.json()
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

  const result = await model.generateContentStream(prompt)

  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      for await (const chunk of result.stream) {
        controller.enqueue(encoder.encode(chunk.text()))
      }
      controller.close()
    },
  })

  return new Response(stream, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
\`\`\`

---

## Structured JSON Outputs and Prompt Engineering with Gemini

When using AI to populate dynamic UI components, raw text is unpredictable. Developers need strictly validated JSON responses matching precise TypeScript interfaces.

- **System Instructions:** Enforce role definitions and boundary constraints before prompt execution.
- **Response Schema:** Force Gemini to return deterministic JSON parsing schemas.
- **Zod Validation:** Validate incoming JSON payload structures prior to UI rendering.

---

## Performance Optimization & Core Web Vitals for AI Apps

Integrating AI into web applications can adversely affect performance if not cached appropriately:

- **Incremental Static Regeneration (ISR):** Cache generated AI content at the edge for repetitive search terms.
- **Optimistic UI Updates:** Use React 19 \`useOptimistic\` hook to instantly reflect pending user queries.
- **Fallback UI Boundaries:** Wrap streaming components in React \`Suspense\` with sleek loading skeletons.

---

## Real-World Enterprise Applications at DevForDevs

At DevForDevs, our engineering team regularly builds custom enterprise solutions incorporating these modern paradigms:

- **AI-Powered School ERP Software:** Automated grading assistance, dynamic lesson plan generation, and intelligent student report cards.
- **Automated Content CMS Engines:** Background CRON pipelines that generate SEO-optimized articles, metadata, and RSS feeds automatically.
- **Custom Corporate Portals:** Smart document search engines using vector embeddings and Gemini multi-modal processing.

---

## Security & Rate-Limiting Guardrails

1. **Rate Limiting:** Implement Upstash Redis or Supabase edge rate-limiters to prevent DDoS and API credit depletion.
2. **Payload Sanitization:** Sanitize all user input prior to sending prompts to mitigate prompt injection attacks.
3. **Cost Control:** Set max output token limits and monitor usage quotas in the Google Cloud Console.

---

## Frequently Asked Questions

**What makes Next.js 15 ideal for AI web applications?**
Next.js 15 provides native support for React 19 Server Components, Streaming HTTP responses, and edge runtime capabilities that reduce time-to-first-token (TTFT) significantly.

**Is Gemini API free to use for developers?**
Google offers generous free tiers for Gemini 1.5 Flash, making it ideal for prototyping and production workloads before scaling to paid usage tiers.

**Can I learn AI web development in DevForDevs courses?**
Yes! Our [MERN Stack Course](/courses) and [React Course](/courses) include hands-on modules on integrating Gemini AI, OpenAI APIs, Server Actions, and full-stack software development.

---

## Summary & Next Steps

Building AI-powered web applications in 2026 requires a modern full-stack mindset. By combining Next.js 15, React 19, and Gemini API, developers can craft responsive, secure, and intelligent web experiences.

Ready to elevate your engineering skills or build custom AI solutions for your organization? Explore our [Website Development Services](/services) or [Contact DevForDevs](/contact) today!`

  const blogData = {
    title,
    slug,
    excerpt: "Discover how to build production-grade, secure, and scalable AI web applications in 2026 using Next.js 15 App Router, React 19 Server Components, streaming responses, and Gemini API.",
    category: "Development",
    tags: ["Next.js 15", "React 19", "AI Integration", "Gemini API", "Full Stack", "2026"],
    meta_title: "Building AI Web Apps with Next.js 15 & Gemini API (2026 Blueprint)",
    meta_description: "Learn how to build AI-powered web applications using Next.js 15, React 19 Server Components, streaming responses, and Gemini API. A full-stack guide by DevForDevs.",
    keywords: [
      "next.js 15 ai tutorial",
      "react 19 gemini api",
      "building ai web apps 2026",
      "nextjs server actions streaming",
      "devfordevs full stack course",
      "mern stack ai integration"
    ],
    featured_image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    image_prompt: "Futuristic digital interface showing AI neural network connections with glowing neon blue and cyan server racks, clean technical setup",
    reading_time: 10,
    author: "DevForDevs",
    status: "published",
    featured: true,
    source: "manual",
    content,
    published_at: now,
    faq: [
      {
        question: "What makes Next.js 15 ideal for AI web applications?",
        answer: "Next.js 15 provides native support for React 19 Server Components, Streaming HTTP responses, and edge runtime capabilities that reduce time-to-first-token (TTFT) significantly."
      },
      {
        question: "Is Gemini API free to use for developers?",
        answer: "Google offers generous free tiers for Gemini 1.5 Flash, making it ideal for prototyping and production workloads before scaling to paid usage tiers."
      },
      {
        question: "Can I learn AI web development in DevForDevs courses?",
        answer: "Yes! Our MERN Stack Course and React Course include hands-on modules on integrating Gemini AI, OpenAI APIs, Server Actions, and full-stack software development."
      }
    ],
    internal_links: [
      { text: "MERN Stack Course", href: "/courses" },
      { text: "Website Development Services", href: "/services" },
      { text: "Contact DevForDevs", href: "/contact" }
    ]
  }

  if (existing) {
    const { error } = await supabaseAdmin
      .from('blogs')
      .update({ ...blogData, updated_at: now })
      .eq('id', existing.id)

    if (error) {
      console.error('Error updating blog:', error.message)
    } else {
      console.log('Successfully updated blog in Supabase!')
    }
  } else {
    const { error } = await supabaseAdmin
      .from('blogs')
      .insert([blogData])

    if (error) {
      console.error('Error inserting blog:', error.message)
    } else {
      console.log('Successfully published new blog to Supabase database!')
    }
  }
}

publishBlog()
