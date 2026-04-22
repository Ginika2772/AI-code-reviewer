# AI Code Review Assistant 🤖

An AI-powered web application that analyzes and reviews source code using **Google Gemini 2.5 Flash**. Get instant feedback on code quality, performance, best practices, and security — with a full review history saved to MongoDB.

---

## ✨ Features

- 🧠 **AI Code Review** — Powered by Google Gemini 2.5 Flash, reviews code like a senior developer with 7+ years of experience
- 💾 **Review History** — Every review is saved to MongoDB and accessible from the history sidebar
- 📂 **Load Past Reviews** — Click any history item to instantly reload the code and review
- 🗑️ **Delete Reviews** — Remove any saved review from history
- 🎨 **Syntax Highlighting** — Code editor with PrismJS highlighting and dark theme UI
- 📝 **Markdown Rendering** — AI feedback rendered as formatted Markdown with code highlighting

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React.js | UI framework |
| Axios | HTTP requests |
| react-simple-code-editor | Code editor with syntax highlighting |
| PrismJS | Syntax highlighting for editor |
| react-markdown | Renders AI review as Markdown |
| rehype-highlight | Code block highlighting in Markdown |
| highlight.js | Syntax themes |

### Backend
| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | Web framework |
| MongoDB | Database for storing reviews |
| Mongoose | ODM for MongoDB schema and queries |
| Google Gemini API | AI code review generation |
| dotenv | Environment variable management |
| cors | Cross-origin resource sharing |

---

## 📁 Project Structure

```
Ai-code-review/
├── BackEnd/
│   ├── server.js              # Entry point — starts Express server
│   ├── .env                   # Environment variables (not committed)
│   └── src/
│       ├── app.js             # Express app setup + DB connection
│       ├── config/
│       │   └── db.js          # MongoDB connection
│       ├── models/
│       │   └── codeReview.model.js   # Mongoose schema
│       ├── controllers/
│       │   └── ai.controller.js      # Request handlers
│       ├── routes/
│       │   └── ai.routes.js          # API route definitions
│       └── services/
│           └── ai.service.js         # Gemini API integration
│
└── FrontEnd/
    └── src/
        ├── App.jsx            # Main component — editor, review, history
        └── App.css            # Styling
```

---

## 🔄 How It Works

```
User types code → clicks Review
        ↓
React frontend sends POST /ai/get-review with code
        ↓
Express controller calls Gemini AI service
        ↓
Gemini 2.5 Flash analyses code and returns review
        ↓
Review saved to MongoDB with timestamp
        ↓
Review displayed in frontend as formatted Markdown
        ↓
History sidebar auto-updates with new entry
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- Google Gemini API key — get it free at [aistudio.google.com](https://aistudio.google.com)

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/Ai-code-review.git
cd Ai-code-review
```

### 2. Setup Backend
```bash
cd BackEnd
npm install
```

Create a `.env` file in the `BackEnd/` folder:
```env
GOOGLE_GEMINI_KEY=your_gemini_api_key_here
MONGODB_URI=mongodb://127.0.0.1:27017/ai-code-reviewer
```

Start the backend:
```bash
node server.js
```

### 3. Setup Frontend
```bash
cd ../FrontEnd
npm install
npm run dev
```

### 4. Open the app
Visit **http://localhost:5173** in your browser.

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/ai/get-review` | Submit code for AI review |
| GET | `/ai/history` | Fetch last 20 saved reviews |
| DELETE | `/ai/history/:id` | Delete a review by ID |

---

## 📸 Screenshots
> Add screenshots of your app here

---

## 🔮 Future Improvements
- [ ] User authentication with JWT
- [ ] Support for multiple programming languages
- [ ] Export review as PDF
- [ ] Share review via public link
- [ ] Dark/light theme toggle

---

## 👩‍💻 Author

**Ginika Gurjar**
- GitHub: [@ginikagurjar2772](https://github.com/ginikagurjar2772)
---

## 📄 License
This project is open source and available under the [MIT License](LICENSE).