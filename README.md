# 🧠 Assembly: Endgame

A word-guessing game inspired by Hangman, built with **React** and **Vite**.
The goal is to guess the hidden word before running out of attempts and prevent the world from falling into Assembly chaos.

---

## 🚀 Features

- Interactive word guessing gameplay
- Visual feedback for **correct** and **wrong** guesses
- Limited number of attempts based on programming languages
- Dynamic UI updates based on game state
- Confetti animation on win 🎉
- Accessible design using **ARIA attributes**
- Conditional rendering for game status messages

---

## 🕹️ How to Play

1. Guess the hidden word by clicking on letters
2. Each wrong guess eliminates a programming language
3. You have a limited number of attempts
4. Win by guessing all letters before running out of guesses

---

## 🛠️ Tech Stack

- ⚛️ React (useState)
- ⚡ Vite
- 🎨 CSS
- 📦 clsx (for conditional classNames)

---

## 🧠 Game Logic Highlights

- Tracks guessed letters and compares them to the target word
- Determines win/lose conditions dynamically
- Calculates remaining attempts based on wrong guesses
- Uses derived state for cleaner logic (e.g. `gameWon`, `gameLost`)

---

## ♿ Accessibility

- Uses `aria-live` for dynamic announcements
- Screen reader-friendly updates for guesses and game status
- Accessible button labels for each letter

---

## 📦 Installation & Setup

Clone the repository:

```bash
git clone https://github.com/emadido/assembly_endgame.git
cd assembly_endgame
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

---

## 🌐 Deployment

This project can be deployed using:

- Vercel
- Netlify
- GitHub Pages

---

## ✨ Possible Improvements

- Add difficulty levels (word length, attempts)
- Add sound effects 🎵
- Store scores or streaks using localStorage
- Add animations for wrong guesses
- Support mobile gestures

---

## 📄 License

This project is open source.
