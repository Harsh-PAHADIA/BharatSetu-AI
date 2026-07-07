# BharatSetu AI - Smart Bharat AI-Powered Civic Companion 🇮🇳

## Problem Statement Alignment
BharatSetu AI addresses the need for a GenAI civic platform that empowers Indian citizens by democratizing access to government services. It helps users:
- Access personalized government schemes
- Report public issues effectively with auto-generated tracking
- Receive context-aware AI assistance in multiple languages
- Understand exact document requirements for civic services

## Features
- **AI Companion**: Conversational agent with Voice Input and Text-to-Speech output.
- **Scheme Finder**: AI analyzes user demographics to recommend relevant policies and benefits.
- **Complaint Portal & Tracker**: Generates formal complaint letters, identifies responsible departments, and saves status in a timeline tracker.
- **Smart Document Guide**: Eliminates bureaucracy confusion by outlining mandatory vs optional documents.
- **Multilingual Support**: Supports English, Hindi, Tamil, and Bengali contextually through Gemini Prompts.
- **Accessibility**: Dark mode and Large Text toggle.

## Architecture & Generative AI Workflow
```mermaid
graph TD
    A[User Query/Form Input] --> B[civicBrain.js]
    B --> C{Intent Detection Prompts}
    C -->|Scheme| D[Scheme Modifier]
    C -->|Complaint| E[Complaint Modifier]
    C -->|Document| F[Document Modifier]
    C -->|General| G[General Modifier]
    D --> H[Combined with CIVIC_PROMPT & Language Rules]
    E --> H
    F --> H
    G --> H
    H --> I[Gemini 1.5 Pro API]
    I --> J[Structured Output rendered in UI]
```

## Prompt Engineering Strategy
We utilize a multi-agent approach in `civicBrain.js`. The system first detects intent (Classification) and then dynamically injects task-specific modifiers (e.g., scheme formatting rules vs complaint drafting rules) alongside a master role-playing prompt (`CIVIC_PROMPT`).

## Google Technologies Used
- **Google Gemini API (1.5 Pro)**: Core intelligence for the platform.
- **Web Speech API**: Powers the native browser text-to-speech and speech-to-text functionality.

## Security Measures
- **Environment Variables**: API keys are securely stored in `.env`.
- **Error Handling**: Graceful degradation in all AI calls with user-facing alerts.

## Testing & Deployment
- Built with React + Vite + TailwindCSS.
- Unit tests run via Vitest.
- Designed for easy serverless deployment on Vercel.
