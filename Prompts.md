# 🧠 Prompts

This file contains the prompts used during the development of **AI Interview Agent**.

The prompts are organized into three stages:

1. **Application Generation / Live URL** — Lovable
2. **Code Extraction / Recreation** — ChatGPT
3. **README.md Generation** — ChatGPT

---

# 1. 🚀 Application Generation / Live URL 

## From Lovable

### Prompt

> Build a mobile app: The Interview Agent
>
> Build the interviewer, not the interview.
>
> ## The Situation
>
> The AI Cohort is a 31-day enterprise AI engineering program covering modern AI topics including:
>
> - Retrieval-Augmented Generation (RAG)
> - Vector Databases
> - Prompt Engineering
> - Agentic AI
> - Model Context Protocol (MCP)
> - AI Deployment
> - Production AI Systems
>
> After completing the cohort, learners should be able to confidently explain the systems they built and the engineering decisions behind them.
>
> However, preparing for technical interviews and effectively communicating this knowledge remains one of the biggest challenges.
>
> Your task is to build an AI Interview Agent that conducts personalized technical interviews based on a candidate's learning journey throughout the cohort.
>
> ## Your Challenge
>
> Design and build an AI agent capable of conducting a realistic, multi-turn technical interview.
>
> The interview should:
>
> - Assess the candidate's understanding of the concepts they have completed.
> - Adapt naturally throughout the conversation.
> - Ask intelligent follow-up questions.
> - Maintain context across the interview.
> - Provide actionable feedback at the end.
>
> The overall experience should resemble a real technical interview rather than a scripted questionnaire.
>
> ## What You're Given
>
> Every team will receive the following resources:
>
> ### 1. Curriculum
>
> A structured JSON containing the complete 31-day AI Cohort curriculum, including:
>
> - Modules
> - Daily topics
> - Learning objectives
> - Tools used throughout the program
>
> ### 2. Candidate Profiles
>
> A collection of candidate profiles describing each participant's progress through the cohort, including:
>
> - Completed missions
> - Attempts
> - Skipped topics
> - Learning signals
>
> ### 3. Technical Specification
>
> A separate document defining:
>
> - Required API contract
> - Submission requirements
> - Request/response formats
>
> ## Minimum Requirements
>
> Your solution must:
>
> - Conduct a conversational technical interview.
> - Ask a minimum of 8 questions covering at least 4 different curriculum days.
> - Generate follow-up questions based on previous responses.
> - Maintain conversation context throughout the interview.
> - Produce structured feedback at the end of the interview.
> - Expose the required HTTP endpoint defined in the Technical Specification.
>
> You are free to choose any:
>
> - AI models
> - Frameworks
> - Agent orchestration strategy
> - Retrieval pipeline
> - System architecture
>
> ## Out of Scope
>
> The following are not required:
>
> - Voice interaction
> - User authentication
> - Persistent user accounts
> - Long-term conversation history
> - Mobile applications
>
> ## Notes
>
> All curriculum and candidate data provided for this challenge are synthetic and intended solely for the hackathon.
>
> Teams may use any AI models, agent frameworks, vector databases, or supporting technologies.
>
> Creativity in interview flow, reasoning, interaction design, and overall user experience is highly encouraged.
>
> ## Attached Resources
>
> - Curriculum JSON
> - Candidate Profiles
> - Technical Specification
>
> ## Additional Product Requirement
>
> Make a mobile app by which AI interviews can work and the frontend and backend will work simultaneously.
>
> The application should be completely AI-based and should also contain a voice module through which a person or user can communicate with the AI interviewer using voice.
>
> ## Resulting Live URL
>
> (https://agent-asker.lovable.app/)
>
### Purpose

This prompt defines the core product requirements for the AI Interview Agent, including:

- Personalized technical interviews
- Multi-turn conversation
- Adaptive questioning
- Follow-up questions
- Context maintenance
- Structured feedback
- Curriculum-aware interviews
- Candidate-aware interviews
- Required API integration
- AI-powered frontend and backend
- Voice-based interaction
- Mobile-first experience

---


# 2. 🔧 Code Extraction

## From ChatGPT

### Prompt

> (https://agent-asker.lovable.app/)
>
> By analyzing this app deeply give me well-structured code format in .zip file format

### Purpose

This prompt was used to analyze the publicly accessible application and request a structured, reusable codebase that could be:

- Opened in VS Code or another IDE
- Run locally
- Organized into a professional project structure
- Uploaded to GitHub
- Used as the foundation for further development

---

# 3. 📖 README.md Generation

## From ChatGPT

### Prompt

> give the readme.md file when the project name is AI Interview Agent & my linkedin is
>
> [https://www.linkedin.com/in/ansh-raj-saxena-999371384/](https://www.linkedin.com/in/ansh-raj-saxena-999371384/)
>
> & my github is this for this project
>
> https://github.com/anshraj090907-arch/AI-Interview-Agent

### Purpose

This prompt was used to generate a professional GitHub `README.md` for the **AI Interview Agent** project.

The README is intended to document:

- Project purpose
- Features
- Architecture
- Technology stack
- Project structure
- Installation
- Local development
- API usage
- Interview flow
- Voice interaction
- Roadmap
- Security considerations
- Deployment
- Contribution guidelines
- Author information
- GitHub repository
- LinkedIn profile

---

# 📌 Prompt Development Workflow

```text
                    AI Interview Agent
                           │
                           ▼
              ┌────────────────────────┐
              │  1. Product Definition │
              │       Lovable Prompt   │
              └────────────┬───────────┘
                           │
                           ▼
              ┌────────────────────────┐
              │  2. Application Build  │
              │   Frontend + Backend   │
              │   AI + Voice Module    │
              └────────────┬───────────┘
                           │
                           ▼
              ┌────────────────────────┐
              │ 3. Code Extraction     │
              │      ChatGPT Prompt     │
              └────────────┬───────────┘
                           │
                           ▼
              ┌────────────────────────┐
              │  4. GitHub Preparation │
              │      README Prompt      │
              └────────────┬───────────┘
                           │
                           ▼
                    GitHub Repository
                           │
                           ▼
              AI Interview Agent
```

---

# 🧩 Prompt Categories

| Stage | Tool | Objective |
|---|---|---|
| Code Extraction | ChatGPT | Analyze and recreate application code |
| Application Generation | Lovable | Build the AI interview application |
| AI Interview Design | Lovable | Define adaptive interview behavior |
| Voice Experience | Lovable | Add voice-based interaction |
| Documentation | ChatGPT | Generate professional GitHub README |

---

# 🎯 Core Requirements Captured by the Prompts

The prompts collectively define the following product requirements.

## AI Interviewing

- Personalized interviews
- Curriculum-aware questioning
- Candidate-aware questioning
- Adaptive questioning
- Follow-up questions
- Context-aware conversations
- Structured feedback

## Technical Interview Coverage

- RAG
- Vector Databases
- Prompt Engineering
- Agentic AI
- MCP
- AI Deployment
- Production AI Systems

## Application

- Mobile-first UI
- AI-powered interviewer
- Frontend and backend integration
- HTTP API
- Voice interaction
- Real-time conversational experience

## Developer Experience

- Structured source code
- Local development
- VS Code compatibility
- GitHub-ready repository
- Professional documentation

---

# 🔗 Project Resources

### Live Application

[Agent Asker / Interview Agent](https://agent-asker.lovable.app/)

### GitHub Repository

[AI Interview Agent](https://github.com/anshraj090907-arch/AI-Interview-Agent)

### Author — LinkedIn

[Ansh Raj Saxena](https://www.linkedin.com/in/ansh-raj-saxena-999371384/)

---

# 👨‍💻 Author

**Ansh Raj Saxena**

AI / Software Engineering Enthusiast · Builder

- GitHub: [anshraj090907-arch](https://github.com/anshraj090907-arch)
- Project: [AI Interview Agent](https://github.com/anshraj090907-arch/AI-Interview-Agent)
- LinkedIn: [Ansh Raj Saxena](https://www.linkedin.com/in/ansh-raj-saxena-999371384/)

---

> **AI Interview Agent — Build the interviewer, not the interview.**
