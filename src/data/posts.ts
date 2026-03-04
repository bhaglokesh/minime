export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  badges?: string[];
  lastUpdated?: string;
  image?: string;
  template?: 'default' | 'roman-list' | 'code-heavy';
}

export const posts: BlogPost[] = [
  {
    id: "switched-to-vite",
    title: "Why I Switched from Create React App to Vite",
    excerpt: "After years of using Create React App, I finally made the switch to Vite. Here's what changed in my workflow and why I won't be going back.",
    date: "February 12, 2026",
    readTime: "5 min read",
    category: "Frontend",
    tags: ["React", "Vite", "Build Tools"],
    badges: ["Featured", "New"],
    lastUpdated: "March 20, 2026",
    image: "https://picsum.photos/seed/vite/800/400",
    template: "code-heavy",
    content: `
After years of using Create React App, I finally made the switch to Vite. Here's what changed in my workflow and why I won't be going back.

For years, Create React App was my go-to starting point for new React projects. It was reliable, well-documented, and required zero configuration to get started. But as projects grew more complex, I kept running into the same pain points: slow cold start times, sluggish HMR, and a black-box webpack config that was difficult to customize.

## The Breaking Point

The final straw was a medium-sized project that took over 45 seconds to start the dev server. Every time I made a config change, I'd wait nearly a minute just to see the result. Modern developer experience this was not.

I'd heard about Vite for a while but kept putting off the migration. One weekend I finally sat down and did it — and I was shocked by how smooth the process was.

### Vite Configuration Example

Here is a simple example of how easy it is to configure Vite with React:

\`\`\`typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
\`\`\`

## Why Vite?

Vite (French for "quick") is a build tool that aims to provide a faster and leaner development experience for modern web projects. It consists of two major parts:

1. A dev server that provides rich feature enhancements over native ES modules, for example extremely fast Hot Module Replacement (HMR).
2. A build command that bundles your code with Rollup, pre-configured to output highly optimized static assets for production.

## The Result

I won't be going back to CRA. The developer experience improvement is too significant to ignore. If you're still on CRA for a new project, I'd strongly encourage giving Vite a try. Your future self will thank you.
    `
  },
  {
    id: "collaborative-editor",
    title: "Building a Real-Time Collaborative Editor from Scratch",
    excerpt: "A deep dive into operational transforms, conflict resolution, and the fascinating challenges behind building apps like Google Docs.",
    date: "January 28, 2026",
    readTime: "10 min read",
    category: "Engineering",
    tags: ["WebSockets", "Algorithms", "Node.js"],
    badges: ["Deep Dive"],
    lastUpdated: "February 10, 2026",
    image: "https://picsum.photos/seed/editor/800/400",
    template: "roman-list",
    content: `
Building a real-time collaborative editor is one of the most challenging and rewarding problems in frontend engineering. It forces you to think about distributed systems, conflict resolution, and performance in ways that typical CRUD apps don't.

## The Challenge

Imagine two users, Alice and Bob, editing the same document. Alice types "Hello" at the beginning. Bob types "World" at the end. If we just send the new state of the document to the server, one user's changes will overwrite the other's. We need a way to merge these changes intelligently.

## Operational Transformation (OT) vs CRDTs

There are two main approaches to this problem: Operational Transformation (OT) and Conflict-free Replicated Data Types (CRDTs).

### Key Differences

*   **Operational Transformation (OT)**
    *   Used by Google Docs
    *   Requires a central server to resolve conflicts
    *   Transforms operations based on concurrent operations
*   **Conflict-free Replicated Data Types (CRDTs)**
    *   Used by Figma and modern collaborative tools
    *   Guarantees strong eventual consistency
    *   No central server required (peer-to-peer friendly)

## Implementation Steps

Here are the primary steps to implement a basic collaborative editor using WebSockets:

1. Set up the WebSocket server
2. Implement the client-side editor (e.g., using ProseMirror or Quill)
3. Integrate the CRDT library (e.g., Yjs or Automerge)
4. Handle cursor presence and awareness
5. Implement offline support and reconnection logic

## Conclusion

For this project, I chose to implement a simple CRDT using Yjs. It allowed me to get up and running quickly while still providing a robust solution for conflict resolution.
    `
  },
  {
    id: "wikipedia-style-design",
    title: "The Case for Wikipedia-Style Simplicity in Modern Web Design",
    excerpt: "We're obsessed with animations, gradients, and complex layouts. But sometimes the best design is the one that gets out of the way.",
    date: "January 5, 2026",
    readTime: "6 min read",
    category: "Design",
    tags: ["UI/UX", "Minimalism", "Web Design"],
    badges: ["Opinion"],
    template: "default",
    content: `
We're obsessed with animations, gradients, and complex layouts. But sometimes the best design is the one that gets out of the way.

## Content is King

When users visit a website, they are usually looking for information. They want to read an article, find a product, or learn how to do something. Design should facilitate this goal, not distract from it.

Wikipedia is the ultimate example of this. It's not "pretty" in the traditional sense, but it is incredibly effective. The typography is legible, the layout is consistent, and the links are clearly distinguishable.

## Applying These Principles

This doesn't mean every site should look like a wiki. But we can learn a lot from its principles:

1. **Hierarchy matters:** Use headings and spacing to structure content clearly.
2. **Speed is a feature:** Don't load heavy assets unless they add real value.
3. **Consistency builds trust:** Don't reinvent the wheel for standard UI elements.

### The CSS Reset

A good starting point for any simple design is a solid CSS reset. Here is a minimal example:

\`\`\`css
*, *::before, *::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  color: #333;
  background-color: #fff;
}

img, picture, video, canvas, svg {
  display: block;
  max-width: 100%;
}
\`\`\`

Let's make the web a little simpler, a little faster, and a little more focused on what matters: the content.
    `
  }
];
