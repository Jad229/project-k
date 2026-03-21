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
- The goal is to make self-improvement feel like playing a game.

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
│   ├── lib/
```

