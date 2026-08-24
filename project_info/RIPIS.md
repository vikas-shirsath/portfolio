# RIPIS — Real-time Interview Practice System

## Project Overview
RIPIS is a desktop mock technical interview platform built to simulate a realistic interview experience for software engineers. The app combines voice interaction, AI-driven coaching, live session state management, and a whiteboard-style coding workflow into one local system that feels like an interview simulator rather than a static demo.

The goal of the project is to help users practice technical interviews in a realistic environment where they can speak naturally, think through a problem, and receive guided feedback without the pressure of a human interviewer.

## What the App Does
This project creates a digital interviewer that:
- presents a technical question
- listens to the user through microphone input
- tracks interview state and progression
- evaluates the user’s spoken responses and whiteboard notes
- provides hints or follow-up prompts when appropriate
- gives a structured interview flow from intro to summary

Instead of acting like a generic chatbot, the system is designed to behave like a controlled interview environment with rules, guardrails, and staged progression. That makes it useful for practicing problem-solving, communication, and technical explanation.

## Core Experience
The user starts in a desktop app that opens a local interview session. The app begins by introducing the interview, defines the question, and guides the candidate through the process. As the user speaks, audio is captured in real time and sent to a speech-to-text pipeline. Their spoken transcript is processed so the interviewer can react based on what is being said.

The system also includes a whiteboard area where the user can write or explain their approach. The backend watches the content, checks whether it looks structurally meaningful, and can support the AI coach in deciding whether to provide a hint, move into a different phase, or summarize the session.

## Technical Architecture
### Frontend
The UI is built with Electron and React + TypeScript.
- Electron provides the desktop shell and local app environment.
- React handles the user interface and real-time interview dashboard.
- The renderer manages the whiteboard input, microphone controls, transcript display, and live status indicators.

### Backend
A FastAPI backend powers the actual interview logic.
- it manages session state and interview flow
- it exposes WebSocket endpoints for live communication
- it orchestrates AI-generated responses and interview transitions
- it stores the current question, transcript history, and coaching state

### AI and Interview Logic
The backend integrates with an AI orchestration layer that generates interviewer and coach responses based on:
- the current interview phase
- the question being asked
- recent transcript history
- whiteboard content
- allowed actions for the current state

The AI is intentionally constrained so it does not directly solve the problem or provide code. Instead, it behaves like a realistic interviewer: asking clarifying questions, guiding the user, suggesting next steps, and keeping responses concise and interview-appropriate.

## Voice and Interaction Flow
A major part of the project is the voice pipeline:
- microphone audio is captured in the renderer
- the audio stream is sent to a Deepgram speech-to-text service
- silence detection is used to determine when a user has stopped speaking
- the transcript is forwarded back into the interview session
- the AI can respond aloud using text-to-speech

This creates a hands-free interview experience where the system feels live and conversational rather than form-based.

## State Machine and Coaching Model
The app uses a state machine to control how the interview progresses.
- it defines the allowed phases of the interview
- it restricts what type of AI behavior is valid at each stage
- it prevents invalid transitions or disallowed actions
- it supports a more structured interview rhythm from introduction to summary

The coaching logic also includes hint management, which limits how many hints are offered and only allows them in appropriate states. This is important because the project is about practicing and guiding, not simply giving away the answer.

## Whiteboard Validation
The project includes a validation layer for the whiteboard area, which helps check whether the user has written something meaningful rather than leaving it blank or putting in random content. This layer inspects the text and flags structural issues, making it useful for interview readiness and helping the system decide whether additional guidance is necessary.

## Why This Project Matters
This project demonstrates a combination of strong engineering skills:
- full-stack desktop application design
- real-time communication using WebSockets
- backend orchestration and session management
- AI-assisted product development with safety constraints
- voice pipeline integration
- conversational UX design
- interview simulation and workflow control

It is not just a toy app — it reflects a real-world product idea where AI supports live learning and skill development through guided interaction.

## Stack
- Electron
- React + TypeScript
- FastAPI
- Python
- WebSockets
- Deepgram for speech recognition and audio output
- AI orchestration for interview and coaching responses


## Potential Next Enhancements
- add richer whiteboard editor tools and syntax highlighting
- support real coding problem evaluation and scoring
- add scorecards and interview summaries
- expand to multiple interview roles and question categories
- integrate user accounts or saved interview histories
- improve analytics and coaching recommendations based on prior sessions

## link
- [github repo link](https://github.com/vikas-shirsath/RIPIS)
- https://github.com/vikas-shirsath/RIPIS
