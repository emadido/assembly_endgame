import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { languages } from "./assets/languages";
import clsx from "clsx";
import { getFarewellText, getRandomWord } from "./assets/utils";
import Confetti from "react-confetti";

function App() {
  /* State values */
  const [currentWord, setCurrentWord] = useState(() => getRandomWord());

  const [guessedLetters, setGuessedLetters] = useState([]);

  /*Derived values*/
  const numGuessesLeft = languages.length - 1;
  const wrongGuessCount = guessedLetters.filter(
    (letter) => !currentWord.includes(letter),
  ).length;

  const gameWon = currentWord
    .split("")
    .every((letter) => guessedLetters.includes(letter));
  const gameLost = wrongGuessCount >= numGuessesLeft;
  const isGameOver = gameWon || gameLost;

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const isLastGuessIncorrect =
    lastGuessedLetter && !currentWord.includes(lastGuessedLetter);
  console.log(isLastGuessIncorrect);

  /* Static values */

  const alphabet = "abcdefghijklmnopqrstuvwxyz";

  function addGuessedLetters(letter) {
    setGuessedLetters((prevLetters) =>
      prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter],
    );
  }

  const languageElements = languages.map((languageObj, index) => {
    const isLanguageLost = index < wrongGuessCount;
    const className = clsx("chip", isLanguageLost && "lost");
    return (
      <span
        className={className}
        style={{
          backgroundColor: languageObj.backgroundColor,
          color: languageObj.color,
        }}
        key={languageObj.name}
      >
        {languageObj.name}
      </span>
    );
  });

  const letterElements = currentWord.split("").map((letter, index) => {
    const shouldRevealLetter = gameLost || guessedLetters.includes(letter);
    const letterClassName = clsx(
      gameLost && !guessedLetters.includes(letter) && "missed-letter",
    );
    return (
      <span key={index} className={letterClassName}>
        {shouldRevealLetter ? letter.toUpperCase() : ""}
      </span>
    );
  });

  const alphabetBtns = alphabet.split("").map((letter) => {
    const isGuessed = guessedLetters.includes(letter);
    const isCorrect = isGuessed && currentWord.includes(letter);
    const isWrong = isGuessed && !currentWord.includes(letter);
    const className = clsx({
      correct: isCorrect,
      wrong: isWrong,
    });

    return (
      <button
        className={className}
        onClick={() => addGuessedLetters(letter)}
        disabled={isGameOver}
        aria-disabled={guessedLetters.includes(letter)}
        aria-label={`Letter ${letter}`}
        key={letter}
      >
        {letter.toUpperCase()}
      </button>
    );
  });

  const gameStatusClass = clsx("game-status", {
    won: gameWon,
    lost: gameLost,
    farewell: !isGameOver && isLastGuessIncorrect,
  });

  function renderGameStatus() {
    if (!isGameOver && isLastGuessIncorrect) {
      return (
        <p className="farewell-message">
          {getFarewellText(languages[wrongGuessCount - 1].name)}
        </p>
      );
    }
    if (gameWon) {
      return (
        <>
          <h2>You Win!</h2>
          <p>Well Done!</p>
        </>
      );
    }
    if (gameLost) {
      return (
        <>
          <h2>Game Over!</h2>
          <p>You lose! Better start learning Assembly!</p>
        </>
      );
    } else {
      return null;
    }
  }

  function startNewGame() {
    setCurrentWord(getRandomWord);
    setGuessedLetters([]);
  }

  return (
    <>
      <main>
        {gameWon && <Confetti recycle={false} numberOfPieces={1000} />}
        <header>
          <h1>Assembly: Endgame</h1>
          <p>
            guess the word in under 8 attempts to keep the programming world
            safe from Assembly!
          </p>
        </header>

        <section aria-live="polite" role="status" className={gameStatusClass}>
          {renderGameStatus()}
        </section>

        <section className="language-chips">{languageElements}</section>
        <section className="word">{letterElements}</section>
        {/* Combined visually-hidden aria-live region for status updates */}
        <section className="sr-only" aria-live="polite" role="status">
          <p>
            {currentWord.includes(lastGuessedLetter)
              ? `Correct! the letter ${lastGuessedLetter} is
              in the word`
              : `Sorry! the letter  ${lastGuessedLetter} is not in the word`}
            you have {numGuessesLeft} attempts left.
          </p>
          <p>
            Current word:{" "}
            {currentWord
              .split("")
              .map((letter) =>
                guessedLetters.includes(letter) ? letter + "." : "blank.",
              )
              .join(" ")}
          </p>
        </section>
        <section className="keyboard">{alphabetBtns}</section>
        {isGameOver && (
          <button onClick={startNewGame} className="new-game">
            New Game
          </button>
        )}
      </main>
    </>
  );
}

export default App;
