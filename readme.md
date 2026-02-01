
# Gemini Pulse AI Chatbot

Gemini Pulse is a modern, responsive, and high-performance AI chatbot built with **React**, **TypeScript**, and the **Google Gemini 3 API**. It provides a seamless conversational experience with real-time streaming responses, persistent conversation context, and a sleek dark-themed UI.

## ✨ Features

- ⚡ **Real-time Streaming**: Watch the AI think and type in real-time.
- 🧠 **Conversational Memory**: Remembers past interactions within the session for natural dialogue.
- 🎨 **Modern UI/UX**: Clean, professional design using Tailwind CSS with glassmorphism effects.
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices.
- 💻 **Syntax Highlighting Ready**: Cleanly formats code snippets and structured text.
- 🚀 **Gemini 3 Powered**: Utilizes the latest `gemini-3-flash-preview` model for lightning-fast, high-quality reasoning.

## 🛠️ Technology Stack

- **Framework**: React 18+
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Engine**: Google Generative AI (@google/genai)
- **Model**: `gemini-3-flash-preview`
- **Build Tooling**: ESM / Modern Web APIs

## 🚀 Getting Started

### Prerequisites

- Node.js installed on your machine.
- A valid **Gemini API Key** from [Google AI Studio](https://aistudio.google.com/).

### Installation & Setup

1. **Environment Variable**: Ensure your environment has the `API_KEY` set.
   ```bash
   # Example for local development
   export API_KEY=your_gemini_api_key_here
   ```

2. **Project Structure**:
   - `index.tsx`: Main entry point.
   - `App.tsx`: Layout and state orchestration.
   - `services/geminiService.ts`: Encapsulated API logic using `@google/genai`.
   - `components/`: Modular UI components (Input, Messages).

3. **Running the App**:
   The app serves as a single-page application. Ensure your development server is configured to handle TypeScript and ESM imports.

## 📖 Usage

- **Send Messages**: Type in the text area and press `Enter` or click the Send icon.
- **Code Support**: Pulse handles markdown-formatted code blocks automatically.
- **Reset Chat**: Use the "Clear Chat" button in the header to start a fresh session and clear conversational context.
- **Suggestions**: Quick-start your conversation with the pre-defined prompt buttons on the home screen.

## 🔒 Security

- The application uses a secure client-side implementation for the Gemini API.
- Ensure your API key is kept secret and not exposed in public repositories.

---

*Generated with ❤️ by Pulse AI Engineering.*
