
import { useEffect, useRef, useState } from "react";
import { generate } from "random-words";
import { useAuth } from "./context/AuthContext";

export default function Hangman() {
  const { username, logout } = useAuth();

  const [targetWord, setTargetWord] = useState(() =>
    generate({ minLength: 5, maxLength: 8 }).toUpperCase()
  );

  const [hint, setHint] = useState("Loading hint...");
  const [usedLetters, setUsedLetters] = useState([]);
  const [letterInput, setLetterInput] = useState("");
  const [wordInput, setWordInput] = useState("");

  const [attempts, setAttempts] = useState(0);
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [result, setResult] = useState("");

  const canvasRef = useRef(null);

  const [history, setHistory] = useState(() =>
    JSON.parse(localStorage.getItem("hangmanScores") || "[]")
  );

  useEffect(() => {
    let cancelled = false;

    async function getHint() {
      setHint("Loading hint...");

      try {
        const response = await fetch(
          `https://api.dictionaryapi.dev/api/v2/entries/en/${targetWord.toLowerCase()}`
        );

        if (!response.ok) {
          throw new Error("Hint not available");
        }

        const data = await response.json();
        const definition =
          data[0]?.meanings?.[0]?.definitions?.[0]?.definition;

        if (!definition) {
          throw new Error("No definition found");
        }

        if (!cancelled) {
          setHint(definition);
        }
      } catch {
        if (!cancelled) {
          setHint("Hint is not available for this word.");
        }
      }
    }

    getHint();

    return () => {
      cancelled = true;
    };
  }, [targetWord]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "black";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";

    // Gallows
    ctx.beginPath();
    ctx.moveTo(30, 220);
    ctx.lineTo(180, 220);
    ctx.moveTo(70, 220);
    ctx.lineTo(70, 25);
    ctx.lineTo(150, 25);
    ctx.lineTo(150, 50);
    ctx.stroke();

    // Head
    if (wrongGuesses >= 1) {
      ctx.beginPath();
      ctx.arc(150, 70, 20, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Body
    if (wrongGuesses >= 2) {
      ctx.beginPath();
      ctx.moveTo(150, 90);
      ctx.lineTo(150, 150);
      ctx.stroke();
    }

    // Left arm
    if (wrongGuesses >= 3) {
      ctx.beginPath();
      ctx.moveTo(150, 105);
      ctx.lineTo(120, 130);
      ctx.stroke();
    }

    // Right arm
    if (wrongGuesses >= 4) {
      ctx.beginPath();
      ctx.moveTo(150, 105);
      ctx.lineTo(180, 130);
      ctx.stroke();
    }

    // Left leg
    if (wrongGuesses >= 5) {
      ctx.beginPath();
      ctx.moveTo(150, 150);
      ctx.lineTo(120, 185);
      ctx.stroke();
    }

    // Right leg
    if (wrongGuesses >= 6) {
      ctx.beginPath();
      ctx.moveTo(150, 150);
      ctx.lineTo(180, 185);
      ctx.stroke();
    }
  }, [wrongGuesses]);

  const finishGame = (outcome, totalAttempts, incorrectAttempts) => {
    const finalScore =
      outcome === "win"
        ? Math.max(10, 100 - incorrectAttempts * 10)
        : 0;

    const newRecord = {
      username,
      word: targetWord,
      score: finalScore,
      attempts: totalAttempts,
      wrongGuesses: incorrectAttempts,
      result: outcome,
    };

    const updatedHistory = [
      newRecord,
      ...JSON.parse(localStorage.getItem("hangmanScores") || "[]"),
    ];

    localStorage.setItem("hangmanScores", JSON.stringify(updatedHistory));

    setHistory(updatedHistory);
    setAttempts(totalAttempts);
    setWrongGuesses(incorrectAttempts);
    setResult(outcome);
  };

  const handleLetterGuess = (e) => {
    e.preventDefault();

    if (result) return;

    const letter = letterInput.trim().toUpperCase();

    // Ignore blank, invalid, or repeated letters
    if (!/^[A-Z]$/.test(letter) || usedLetters.includes(letter)) {
      setLetterInput("");
      return;
    }

    const updatedUsedLetters = [...usedLetters, letter];
    const newTotalAttempts = attempts + 1;

    setUsedLetters(updatedUsedLetters);
    setAttempts(newTotalAttempts);
    setLetterInput("");

    // Incorrect letter
    if (!targetWord.includes(letter)) {
      const newWrongGuesses = wrongGuesses + 1;

      setWrongGuesses(newWrongGuesses);

      if (newWrongGuesses === 6) {
        finishGame("lose", newTotalAttempts, newWrongGuesses);
      }

      return;
    }

    // Check whether every letter has been revealed
    const allLettersRevealed = [...targetWord].every((character) =>
      updatedUsedLetters.includes(character)
    );

    if (allLettersRevealed) {
      finishGame("win", newTotalAttempts, wrongGuesses);
    }
  };

  const handleWordGuess = (e) => {
    e.preventDefault();

    if (result) return;

    const guessedWord = wordInput.trim().toUpperCase();

    // Ignore blank or invalid words
    if (!/^[A-Z]+$/.test(guessedWord)) {
      setWordInput("");
      return;
    }

    const newTotalAttempts = attempts + 1;
    setAttempts(newTotalAttempts);
    setWordInput("");

    // Correct whole-word guess
    if (guessedWord === targetWord) {
      setUsedLetters([...new Set(targetWord)]);

      finishGame("win", newTotalAttempts, wrongGuesses);
      return;
    }

    // Incorrect whole-word guess
    const newWrongGuesses = wrongGuesses + 1;

    setWrongGuesses(newWrongGuesses);

    if (newWrongGuesses === 6) {
      finishGame("lose", newTotalAttempts, newWrongGuesses);
    }
  };

  const startNewRound = () => {
    const newWord = generate({
      minLength: 5,
      maxLength: 8,
    }).toUpperCase();

    setTargetWord(newWord);
    setUsedLetters([]);
    setLetterInput("");
    setWordInput("");
    setAttempts(0);
    setWrongGuesses(0);
    setResult("");
    setHint("Loading hint...");
  };

  const score =
    result === "win"
      ? Math.max(10, 100 - wrongGuesses * 10)
      : 0;

  const wordBoxWidth =
    targetWord.length * 35 + (targetWord.length - 1) * 5;

  return (
    <div className="game-page">
      <div className="game-header">
        <h1>Hangman Game</h1>
        <p>Welcome, {username}!</p>
      </div>

      <div
        className="game-container"
        style={{
          "--word-width": `${wordBoxWidth}px`,
        }}
      >
        <p className="game-description">
          Guess the hidden word before the hangman is completed.
        </p>

        <div className="game-main-row">
          <div className="drawing-area">
            <canvas ref={canvasRef} width="220" height="250" />
          </div>

          <div className="hint-box">
            <h3>Hint</h3>
            <p>{hint}</p>
          </div>
        </div>

        <div className="game-inputs">
          {/* Word */}
          <div className="word-display">
            <strong>Word:</strong>

            <div className="word-letters">
              {targetWord.split("").map((letter, index) => (
                <div className="letter-box" key={index}>
                  {usedLetters.includes(letter) || result === "lose"
                    ? letter.toLowerCase()
                    : ""}
                </div>
              ))}
            </div>
          </div>

          {/* Guess Character */}
          <form className="guess-form" onSubmit={handleLetterGuess}>
            <div className="input-group">
              <label htmlFor="letter-input">Guess Character:</label>

              <input
                id="letter-input"
                type="text"
                maxLength="1"
                value={letterInput}
                onChange={(e) => setLetterInput(e.target.value)}
                disabled={Boolean(result)}
              />

              <button type="submit" disabled={Boolean(result)}>
                Guess
              </button>
            </div>
          </form>

          {/* Guess Word */}
          <form className="guess-form" onSubmit={handleWordGuess}>
            <div className="input-group">
              <label htmlFor="word-input">Guess Word:</label>

              <input
                id="word-input"
                type="text"
                value={wordInput}
                onChange={(e) => setWordInput(e.target.value)}
                disabled={Boolean(result)}
              />

              <button type="submit" disabled={Boolean(result)}>
                Guess
              </button>
            </div>
          </form>

          {/* Used Letters */}
          <div className="used-letters">
            <strong>Used Part:</strong>
            <span>{usedLetters.join(" ").toLowerCase()}</span>
          </div>
        </div>

        {/* Attempts */}
        <div className="attempt-info">
          <p>Attempt: {attempts}</p>
          <p>Incorrect Attempt: {wrongGuesses} / 6</p>
        </div>

        {/* Result */}
        {result && (
          <div className="result-box">
            <h2 className={result === "win" ? "win-message" : "lose-message"}>
              {result === "win" ? "You Win" : "Game Over! You Lose!"}
            </h2>

            <button
              className="play-again-btn"
              onClick={startNewRound}
            >
              Play Again
            </button>

            <div className="final-score">
              <p>Score: {score}</p>
            </div>
          </div>
        )}

        {/* Logout */}
        <div className="game-footer">
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>

        {/* Score History */}
        <div className="score-card">
          <h2>Score</h2>

          {history.length === 0 ? (
            <p>No game history yet.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Word</th>
                    <th>Score</th>
                    <th>Attempt</th>
                    <th>Wrong Guessed</th>
                  </tr>
                </thead>

                <tbody>
                  {history.map((record, index) => (
                    <tr key={index}>
                      <td>{record.username}</td>
                      <td>{record.word.toLowerCase()}</td>
                      <td>{record.score}</td>
                      <td>{record.attempts}</td>
                      <td>{record.wrongGuesses}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
