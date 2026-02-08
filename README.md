# BookNest 📚

**Track books. Read smarter. Let AI guide you.**

BookNest is a modern, AI-powered web application designed to help students and casual readers track their collections, gain reading insights, and discover their next favorite book through artificial intelligence.

## 🚀 Features

- **Smart Library**: Track books you're reading, have read, or want to read.
- **AI Companion**:
  - Get summaries and "Explain Like I'm 12" breakdowns.
  - Receive personalized book recommendations.
  - Estimate reading times and get efficiency tips.
- **Reading Insights**: Visualize your reading habits and genre preferences.
- **Beautiful UI**: Clean, responsive interface with Dark Mode support.
- **Privacy First**: All data is stored locally in your browser.

## 🛠️ Tech Stack

**Frontend:**
- React.js (Vite)
- Tailwind CSS (Styling)
- React Router (Navigation)
- Framer Motion (Animations)
- Lucide React (Icons)

**Backend:**
- Node.js & Express.js (Lightweight API proxy)
- OpenAI API (Intelligence)

## 🏃‍♂️ Getting Started

### Prerequisites
- Node.js installed on your machine.

### Installation

1.  **Clone the repository** (if applicable) or navigate to the project folder.

2.  **Setup Backend**:
    ```bash
    cd server
    npm install
    # Optional: Create a .env file and add your OPENAI_API_KEY for real AI features
    # cp .env.example .env
    node index.js
    ```
    *Note: The server runs on port 5000.*

3.  **Setup Frontend**:
    ```bash
    cd ../client
    npm install
    npm run dev
    ```
    *Note: The frontend runs on http://localhost:5173.*

4.  **Open the App**: Visit `http://localhost:5173` in your browser.

## 🔮 Future Improvements

- [ ] User Authentication (Supabase/Firebase) to save data across devices.
- [ ] GoodReads Import/Export functionality.
- [ ] Social features to share reading lists with friends.
- [ ] Mobile App (React Native).

---
Built with ❤️ for generic coding tasks.
