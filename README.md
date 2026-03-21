# 🧙‍♂️ Project K — RPG Habit Tracker

**Project K** is a gamified habit tracker that transforms real-life goals into RPG-style quests.
Users complete daily quests, earn XP, and level up their character by building consistent habits.

---

## 🎯 Core Idea

Instead of a traditional to-do list, Project K creates a **game-like system** Inspired by [Solo Leveling](https://weebcentral.com/series/01J76XYCPSY3C4BNPBRY8JMCBE/Solo-Leveling)

- Habits = **Quests**
- Progress = **XP + Levels**
- Consistency = **Stats**
- AI = **Game Master**

The goal is to make self-improvement feel like playing a game.

---

## ⚔️ Core Features (MVP)

### ✅ Quest System

- Users receive daily quests based on their goals
- Each quest includes:
  - Title
  - Description
  - Difficulty
  - XP reward

---

### 🤖 AI Quest Generation

- AI generates structured, actionable quests from user goals
- Example:
  - Goal: *“Get fit”*
  - Quest: *“Walk for 15 minutes”*

---

### 🧠 AI Validation System

- Users must **submit proof** of completion
- Validation types:
  - Text (reflection)
  - Timer (focus session)
  - Photo (future)

AI evaluates:

- Effort
- Specificity
- Completion

---

### 📈 Progression System

- XP rewards for completed quests
- As you level up the quest should get harder (Planned)
- Leveling system
- Stats (future expansion):
  - Strength
  - Intelligence
  - Discipline
  - Vitality

---

### 🔥 Streak System (Planned)

- Daily quest completion builds streaks
- Missing quests breaks streaks

---

## 🧱 Tech Stack

- **Frontend / Backend:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Database:** MongoDB (Atlas)
- **AI:** OpenAI API
- **Auth:** NextAuth (Auth.js)
- **Deployment:** Vercel

---

## 📁 Project Structure

```
project-k/
├── src/
│   ├── app/              # Next.js pages + API routes
│   │   └── api/          # AI + backend endpoints
│   ├── components/       # UI components
│   ├── lib/              # utilities (AI, DB, helpers)
│   ├── types/            # TypeScript types
│   └── styles/
├── public/
├── package.json
```

---

## 🔁 Core Game Loop

1. User sets a goal
2. AI generates a quest
3. User completes the quest
4. User submits proof
5. AI validates submission
6. User earns XP (or fails)

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone git@github.com:Jad229/project-k.git
cd project-k
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the dev server

```bash
npm run dev
```

---

## 🔑 Environment Variables

Create a `.env.local` file:

```
OPENAI_API_KEY=your_api_key
MONGODB_URI=your_mongodb_connection
NEXTAUTH_SECRET=your_secret
```

---

## 🛠️ Development Workflow

- Use **feature branches**:
  ```
  feature/quest-ui
  feature/ai-validation
  feature/xp-system
  ```
- Keep commits small and focused
- Merge to `main` only when stable

---

## 📌 Roadmap

### Phase 1 (MVP)

- Quest UI
- Text submission
- AI validation
- XP system

### Phase 2

- AI quest generation
- MongoDB integration
- Difficulty scaling

### Phase 3

- Streak system
- Stat system
- Consequences (failure penalties)

### Phase 4

- RPG UI polish
- Avatar system
- Titles / progression tiers

---

## 🧠 Philosophy

Project K is inspired by **kaizen** — continuous improvement through small, consistent actions.

The system is designed to:

- Reduce overwhelm
- Encourage daily progress
- Build identity through repetition

---

## 👤 Author

Built by Justin Diaz
Focused on becoming a high-level software engineer and building real-world systems.

---

## 🧩 Future Vision

- Social features (parties, leaderboards)
- Mobile app
- AI-powered coaching
- Full RPG progression system

---

> “You don’t rise to the level of your goals. You fall to the level of your systems.”

