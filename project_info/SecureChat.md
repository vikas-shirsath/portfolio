# SecureChat — End-to-End Encrypted Messaging Platform

## Project Overview
SecureChat is a full-stack real-time messaging application designed to provide private, secure communication in a modern web interface. The project focuses on solving one of the biggest concerns in digital communication today: privacy. Instead of sending messages in plain text that can be read by servers or intercepted in transit, this app uses end-to-end encryption so only the sender and intended recipient can read the actual message content.

This project combines React for the frontend, Spring Boot for the backend, PostgreSQL via Supabase for data persistence, and WebSocket communication for real-time messaging. It is designed to feel like a production-ready chat product while demonstrating strong engineering decisions around security, authentication, and scalable architecture.

## The Problem It Solves
Most traditional chat applications store user messages on servers in readable formats, which raises concerns around privacy, surveillance, data breaches, and unauthorized access. SecureChat addresses this by implementing a zero-knowledge messaging model where the server only relays encrypted data and never sees the plaintext content.

The app is especially relevant for users who need trustworthy communication for sensitive conversations, small team collaboration, or private messaging without sacrificing usability or speed.

## Key Features
- End-to-end encrypted messaging using RSA + AES hybrid encryption
- Real-time one-to-one chat using WebSockets and STOMP
- Secure group chat creation and membership management
- JWT-based authentication with password hashing
- Online/offline user presence tracking
- Message delivery and read status tracking
- Responsive dark-themed frontend UI
- Cloud database integration using Supabase PostgreSQL
- User search and contact-based communication flow

## How It Works
When a user sends a message:
1. The frontend generates a unique AES key for that message.
2. The message content is encrypted with AES.
3. The AES key is encrypted with the recipient’s RSA public key.
4. Both encrypted parts are sent to the server.
5. The server stores and forwards the encrypted data without decrypting it.
6. The recipient decrypts the AES key using their private key and then decrypts the message locally.

This ensures that the server never has access to the original plaintext, which is a core security principle of the application.

## Technology Stack
### Frontend
- React
- JavaScript
- Vite
- CSS with custom styling and responsive design
- Axios for API requests
- Web Crypto API for client-side encryption

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- JWT authentication
- STOMP over WebSocket

### Database & Infrastructure
- PostgreSQL via Supabase
- REST API architecture
- JWT token-based session management

## Architecture
The project follows a layered backend architecture with clear separation between controllers, services, repositories, and models. The frontend communicates with the backend through REST endpoints and WebSocket channels. Messages are encrypted on the client side before they ever reach the server, which keeps the system aligned with secure-by-design principles.

The overall structure is built to support:
- User registration and login
- Secure message transmission
- Group chat operations
- Presence updates
- Real-time communication with minimal latency

## Why This Project Is Valuable
This project demonstrates a strong mix of technical and practical skills:
- Security-first application design
- Real-time system implementation
- Full-stack development experience
- API design and backend architecture
- Frontend state management and UX design
- Database modeling and integration
- Production-minded thinking around authentication and privacy

It is a strong portfolio project because it shows that I can build more than a simple CRUD application — I can design a secure, interactive product that resembles a real-world communication platform.

## Challenges Faced
One of the biggest challenges in this project was implementing true end-to-end encryption in a way that remained usable in a web app. This required careful handling of:
- RSA and AES key management
- Secure public key storage
- Client-side decryption flow
- WebSocket message delivery without exposing plaintext
- Maintaining chat history while preserving encryption integrity

The project also required balancing user experience with strong security principles, making sure the app remained smooth and intuitive while keeping encryption logic robust.

## Project Outcome
SecureChat is a working prototype of a privacy-focused messaging system with a visually polished interface and secure architecture. It demonstrates a practical application of modern web security, real-time communication, and full-stack engineering.

This project is ideal for a portfolio because it highlights both technical depth and product thinking. It shows the ability to build secure, scalable, and user-facing software that solves a meaningful real-world problem.

## link
- [github repo link](https://github.com/vikas-shirsath/ChatApp)
- https://github.com/vikas-shirsath/ChatApp
- [Live Demo Link](https://chat-app-alpha-ten-85.vercel.app/)
- https://chat-app-alpha-ten-85.vercel.app/