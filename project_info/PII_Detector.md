# PII Detector

## Portfolio Project Summary

This project is a full-stack document intelligence application designed to detect personally identifiable information (PII) in uploaded files. The goal is to help users quickly identify sensitive data such as Aadhaar numbers, PAN numbers, phone numbers, email addresses, and other personal details in documents or scanned images before they are shared, stored, or processed further.

The application combines a Java Spring Boot backend with a React frontend to create a simple, practical workflow for real-world data privacy and document review use cases.

---

## What the project does

The app allows a user to upload a file and analyze it for sensitive information. It supports:

- PDF files
- Plain text files
- Image files such as JPG and PNG

Once a file is uploaded, the system performs the following steps:

1. Validates the file type
2. Extracts readable text from the file
3. Uses OCR for image-based documents when needed
4. Scans the extracted content for PII patterns using regex-based detection
5. Displays the results in a clean, readable dashboard

This makes the application useful in scenarios such as:

- Reviewing scanned forms and IDs
- Detecting PII in documents before sharing
- Reducing the risk of accidental exposure of personal data
- Building awareness around privacy and data protection

---

## Tech stack

### Frontend
- React
- Vite
- Axios for API requests
- Material UI components for UI elements

### Backend
- Java Spring Boot
- REST API architecture
- Multipart file upload handling

### Data processing and detection
- PDFBox for PDF text extraction
- Tesseract OCR for scanning image-based documents
- Java regex-based pattern matching for detecting PII

---

## How the app works

The workflow starts in the React frontend, where the user selects a file and uploads it to the backend. The backend receives the uploaded file through a Spring Boot API endpoint and determines the file type.

- For PDFs and text files, the backend extracts text directly.
- For images, it runs OCR to convert the image into machine-readable text.
- The extracted text is then analyzed using pattern-based detection rules for categories like Aadhaar, PAN, email, and phone numbers.
- The results are returned to the frontend and displayed in an interactive dashboard.

This project demonstrates the full cycle of a practical data-processing system: input, extraction, analysis, and visualization.

---

## Key features

- File upload for different document types
- Text extraction from PDFs and plain-text files
- OCR support for scanned images
- PII pattern detection using regex logic
- Responsive UI for upload and result viewing
- Real-time processing feedback with loading states
- User-friendly result display for privacy-related insights

---

## Why this project is impressive

This project combines multiple technical skills in a single application:

- Full-stack development
- API integration between frontend and backend
- File handling and document processing
- OCR and text extraction
- Data privacy and sensitive information detection
- UI/UX design for presenting technical results clearly

It shows that I can build more than just a basic frontend or backend project — I can create a functional end-to-end product that solves a real problem.

---

## What I learned from this project

This project helped strengthen my understanding of:

- Building REST APIs with Spring Boot
- Handling multipart file uploads securely and efficiently
- Using OCR tools for document processing
- Working with regex-based detection for structured data
- Designing a frontend experience that communicates complex processing results clearly
- Creating solutions for privacy and security-oriented applications

---

## link
- [github repo link](https://github.com/vikas-shirsath/Null_Pointers_AB2_10) 
- https://github.com/vikas-shirsath/Null_Pointers_AB2_10