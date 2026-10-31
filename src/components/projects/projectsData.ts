import type { ProjectData } from "./types";
import {
  aiTaskProcessingConfig,
  golfCharityConfig,
  shaadiBioConfig,
  zynetraConfig,
} from "../architecture-explorer/configs/portfolio-projects";

export const projects: ProjectData[] = [
  {
    id: "ai-task-processing-platform",
    name: "AI Task Processing Platform",
    description:
      "A distributed platform that processes text tasks asynchronously through a Redis queue and Python worker.",
    overview:
      "Users can create text-processing tasks from a React dashboard. A Node.js API stores task state in MongoDB, sends work to Redis, and a Python worker processes it asynchronously before saving the result.",
    problem:
      "Text-processing work can take place outside the request-response cycle, with task status and results persisted for users to review.",
    stack: ["React", "Node.js", "Python", "Redis", "MongoDB", "Docker", "Kubernetes"],
    architectureConfig: aiTaskProcessingConfig,
    features: [
      "JWT registration and login",
      "Asynchronous task queue with a Python worker",
      "Uppercase, lowercase, reverse, and word-count operations",
      "Task statuses and results saved in MongoDB",
    ],
    engineeringDecisions: [
      "Split the React frontend, Node.js API, and Python worker into separate services so task execution can scale independently from user requests.",
      "Use Redis as a queue between the API and worker, keeping longer-running text processing outside the request-response cycle.",
      "Persist task status and results in MongoDB so the dashboard can show progress and completed work after refreshes.",
      "Keep Kubernetes manifests in a separate infrastructure repository and use Argo CD for GitOps deployment.",
    ],
    challengesSolved: [
      "Kept the API responsive while tasks are processed asynchronously by a separate Python service.",
      "Connected the worker and API through Redis while storing durable task records and output in MongoDB.",
      "Built a deployment flow that updates application images and synchronizes Kubernetes configuration through CI and Argo CD.",
    ],
    github: "https://github.com/Ritik-Gswmi/ai-task-processing-platform",
    demo: "https://ai-task-processing-platform.vercel.app/",
  },
  {
    id: "zynetra",
    name: "Zynetra",
    description:
      "A cross-platform micro-learning mobile app for bite-sized lessons, interactive quizzes, and learning progress.",
    overview:
      "Zynetra is a React Native and Expo mobile application backed by a NestJS API and MongoDB. It brings learning content, progress tracking, and reminders together in a mobile-first experience.",
    problem:
      "Make learning easier to fit into a daily routine with short lessons, quizzes, and tools that help learners track and return to their progress.",
    stack: ["React Native", "Expo", "TypeScript", "NestJS", "MongoDB"],
    architectureConfig: zynetraConfig,
    features: [
      "Bite-sized educational content and interactive quizzes",
      "Learning progress tracking and smart reminders",
      "Push notifications and deep linking",
      "REST API integration with a NestJS backend",
    ],
    engineeringDecisions: [
      "Separate the Expo mobile client from the NestJS API in a two-part repository structure.",
      "Use JWT-based authentication and persistent client state to support signed-in learning across app sessions.",
      "Use React Query for API data and Zustand for client state, keeping server state and local interaction state distinct.",
      "Support deep links from notifications and provide an offline mock API mode for development.",
    ],
    challengesSolved: [
      "Connect mobile navigation to notification and deep-link entry points so learners can return to relevant content.",
      "Provide an offline development path while keeping the app integrated with the REST API for normal use.",
      "Coordinate authentication, learning progress, and reminders across the mobile client and backend services.",
    ],
    github: "https://github.com/Ritik-Gswmi/zynetra",
    demo: "https://github.com/Ritik-Gswmi/zynetra/releases/latest/download/zynetra-latest.apk",
  },
  {
    id: "golf-charity-platform",
    name: "Golf Charity Platform",
    description:
      "A golf score tracking and charity subscription platform with monthly draws and a secure serverless backend.",
    overview:
      "This full-stack platform combines golf performance tracking with charity subscriptions. It uses Next.js with Supabase for authentication, PostgreSQL data, and access control, with a Stripe-ready subscription design.",
    problem:
      "Bring score tracking, monthly draws, and charitable giving together in a subscription-based experience.",
    stack: ["Next.js", "Supabase", "PostgreSQL", "Supabase Auth"],
    architectureConfig: golfCharityConfig,
    features: [
      "Golf score tracking and monthly draws",
      "Charity selection and donation preferences",
      "Protected dashboards and subscription access",
      "PostgreSQL Row Level Security",
    ],
    engineeringDecisions: [
      "Use Supabase Auth and PostgreSQL as the managed backend, with Row Level Security policies enforcing data access at the database layer.",
      "Protect dashboard routes with middleware and check subscription status before granting access.",
      "Enforce the five-score limit in both a PostgreSQL trigger and API-side pruning to preserve the rule across write paths.",
      "Keep the subscription flow Stripe-compatible while using a mock payment gateway until live payment onboarding is available.",
    ],
    challengesSolved: [
      "Apply access control in both middleware and database policies so protected routes and stored records share consistent authorization.",
      "Enforce score limits at the database and application layers, reducing reliance on a single client-side check.",
      "Model subscription checkout and confirmation without requiring a live payment integration in the current deployment.",
    ],
    github: "https://github.com/Ritik-Gswmi/golf-charity-platform",
    demo: "https://golf-charity-platform-seven-nu.vercel.app/",
  },
  {
    id: "shaadibio",
    name: "ShaadiBio",
    description:
      "A MERN app for creating, previewing, managing, and downloading professional marriage biodata profiles.",
    overview:
      "Users can securely register, enter personal and family details, upload a profile photo, preview a biodata design, and generate a downloadable PDF. The application includes a React frontend and Node.js/Express backend with MongoDB.",
    problem:
      "Make it straightforward to create and customize a polished marriage biodata without manually formatting and exporting a document.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "PDF Generation"],
    architectureConfig: shaadiBioConfig,
    features: [
      "Authentication and biodata profile management",
      "Validated personal, family, education, and horoscope forms",
      "Photo upload and customizable templates",
      "Biodata preview and downloadable PDF",
    ],
    engineeringDecisions: [
      "Separate the React/Vite frontend from the Express API, with MongoDB storing user and biodata records.",
      "Use JWT authentication for protected profile and biodata operations, with owner and admin checks on sensitive endpoints.",
      "Validate uploaded profile photos by type and size, and provide template and theme options in the preview flow.",
      "Generate downloadable PDFs from the biodata preview and support JSON export and import for user data portability.",
    ],
    challengesSolved: [
      "Turn structured personal and family information into a polished biodata document users can preview and download.",
      "Restrict profile and biodata APIs according to authentication, ownership, and admin privileges.",
      "Handle photo uploads and user-submitted form data with validation, while supporting editing and paginated administration.",
    ],
    github: "https://github.com/Ritik-Gswmi/shaadibio",
    demo: "https://shaadibio-pf3j.onrender.com",
  },
];
