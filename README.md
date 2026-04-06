# 🎮 GameRecommender

A fullstack web application that recommends games based on your preferences - genre, platform, and tags - powered by the [RAWG Video Games Database API](https://rawg.io/apidocs).

> ⚠️ This is a learning project built from scratch with no prior experience. Filtering results may not always be perfect.

---

## 📸 Screenshots

### Survey Form
![Survey Form](./screenshots/mainPage.png)

> Select your preferred genres, platforms, and tags - then hit **Find Games**.

---

## 🛠️ Tech Stack

| Layer    | Technology                     |
|----------|--------------------------------|
| Frontend | React + Vite                   |
| Backend  | C# / ASP.NET Core (.NET 10.0)  |
| Data     | RAWG Video Games Database API  |

---

## ⚙️ How It Works

1. The user selects at least one **genre**, only one **platform**, and one **tag**
2. The frontend sends the selected preferences to the backend
3. The backend queries the RAWG API with those filters
4. Matching games are returned and displayed with their cover, release date, rating, and Metacritic score

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (for the frontend)
- [Visual Studio 2022+](https://visualstudio.microsoft.com/) (for the backend)
- A free [RAWG API key](https://rawg.io/apidocs)

---

### 🔧 Backend Setup

1. Open `Backend/GameRecommenderAPI/GameRecommenderAPI.sln` in **Visual Studio**
2. In `appsettings.json`, replace the placeholder with your RAWG API key:
   ```json
   {
     "RawgApiKey": "YOUR_RAWG_API_KEY"
   }
   ```
3. Run the project (press **F5** or click the green **Run** button)
4. Note the port shown in the console (e.g. `https://localhost:7XXX`)

---

### 🎨 Frontend Setup

1. Open the project folder in **VS Code**
2. Install dependencies:
   ```bash
   npm install
   ```
3. Navigate to the frontend directory and start the dev server:
   ```bash
   cd Frontend
   cd GameRecommender
   npm run dev
   ```
4. Note the port shown in the console (e.g. `http://localhost:5173`) and open it in your browser

---

## 📁 Project Structure

```
GameRecommender/
├── Backend/
│   └── GameRecommenderAPI/      # ASP.NET Core Web API
│       ├── Controllers/
│       ├── Models/
│       └── ...
└── Frontend/
    └── GameRecommender/         # React + Vite app
        ├── src/
        │   ├── components/Survey/
        │   │   ├── SurveyForm.jsx
        │   │   └── SurveyResult.jsx
        │   ├── App.jsx
        │   └── main.jsx
        └── ...
```

---

## 📝 Notes

- This project was built as a **first fullstack experience** - from zero knowledge to a working app
- Game filtering via RAWG API is functional but not perfectly fine-tuned
- No database is used - all game data is fetched live from RAWG
