import React, { useState, useEffect } from "react";
import data from "../data.json";
import { MoveLeft, MoveRight } from "lucide-react";

const words = data;

function Words() {
  const user = localStorage.getItem("name");
  const image = localStorage.getItem("vocab-app-user");

  const [flipped, setFlipped] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [animateCard, setAnimateCard] = useState(true);

  /* 🔥 REAL STREAK STATE */
  const [streak, setStreak] = useState(1);

  const dataItem = words[currentIndex];

  /* ---------- STREAK LOGIC ---------- */
  useEffect(() => {
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem("lastStreakDate");
    const storedStreak = Number(localStorage.getItem("streakCount")) || 0;

    if (!lastDate) {
      // First ever day
      localStorage.setItem("lastStreakDate", today);
      localStorage.setItem("streakCount", 1);
      setStreak(1);
    } else {
      const diff =
        (new Date(today) - new Date(lastDate)) / (1000 * 60 * 60 * 24);

      if (diff === 0) {
        // Same day
        setStreak(storedStreak);
      } else if (diff === 1) {
        // Next consecutive day
        const newStreak = storedStreak + 1;
        localStorage.setItem("streakCount", newStreak);
        localStorage.setItem("lastStreakDate", today);
        setStreak(newStreak);
      } else {
        // Missed days → reset
        localStorage.setItem("streakCount", 1);
        localStorage.setItem("lastStreakDate", today);
        setStreak(1);
      }
    }
  }, []);

  /* 🎯 difficulty badge color */
  const difficultyBadge =
    dataItem.difficulty === "easy"
      ? "bg-green-500"
      : dataItem.difficulty === "medium"
        ? "bg-yellow-400"
        : "bg-red-500 text-white";

  function getRandomWord() {
    setHasStarted(true);

    let randomIndex = Math.floor(Math.random() * words.length);
    if (randomIndex === currentIndex && words.length > 1) {
      randomIndex = (randomIndex + 1) % words.length;
    }

    // trigger animation
    setAnimateCard(false);
    setTimeout(() => {
      setCurrentIndex(randomIndex);
      setFlipped(false);
      setAnimateCard(true);
    }, 180);
  }

  return (
    <>
      {/* HEADER */}
      <div className="absolute top-5 left-0 w-full px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={image}
            alt="avatar"
            className="w-10 h-10 rounded-full object-cover"
          />
          <h1>Hello, {user}</h1>
        </div>

        <div className="font-bold">🔥 Day {streak}</div>
      </div>

      {/* CARD */}
      <div
        className={`relative w-[80%] max-w-xl h-[55%] perspective ${
          animateCard ? "animate-card-cool" : "opacity-0"
        }`}
      >
        {!hasStarted ? (
          <div className="bg-gray-800 rounded-3xl p-6 h-full flex flex-col justify-center items-center text-center">
            <h1 className="text-4xl font-bold mb-4">🔥 Day {streak}</h1>
            <p className="text-gray-300">
              Click <span className="text-green-400">Get word</span> to start
              learning today.
            </p>
          </div>
        ) : (
          <div
            className={`relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${
              flipped ? "rotate-y-180" : ""
            }`}
          >
            {/* FRONT */}
            <div className="absolute inset-0 bg-gray-800 rounded-3xl p-6 backface-hidden">
              <div className="flex items-center justify-between">
                <p
                  className={`${difficultyBadge} text-black px-4 py-1 rounded-full text-sm w-fit capitalize`}
                >
                  {dataItem.difficulty}
                </p>
                <a
                  href={`https://www.google.com/search?q=${dataItem.word}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src="https://1000logos.net/wp-content/uploads/2016/11/New-Google-Logo.jpg"
                    alt="google"
                    className="w-10 h-10 rounded-full"
                  />
                </a>
              </div>

              <div className="flex flex-col gap-4 mt-6">
                <h1 className="text-2xl font-semibold">"{dataItem.word}"</h1>
                <p>{dataItem.meaning_english}</p>

                <p className="font-bold text-amber-300">Synonyms</p>
                <p>{dataItem.synonyms.join(" , ")}</p>

                <p className="font-bold text-amber-300">Antonyms</p>
                <p>{dataItem.antonyms.join(" , ")}</p>
              </div>

              <button
                onClick={() => setFlipped(true)}
                className="absolute bottom-5 right-5 bg-amber-400 p-3 rounded-full text-black"
              >
                <MoveRight />
              </button>
            </div>

            {/* BACK */}
            <div className="absolute inset-0 bg-gray-800 rounded-3xl p-6 rotate-y-180 backface-hidden">
              <div className="flex flex-col justify-center gap-6 h-full">
                <p className="text-lg text-amber-300">
                  {dataItem.meaning_hinglish}
                </p>
                <p className="italic">{dataItem.example_sentence_hinglish}</p>
                <p className="italic">{dataItem.example_sentence}</p>
              </div>

              <button
                onClick={() => setFlipped(false)}
                className="absolute bottom-5 left-5 bg-amber-400 p-3 rounded-full text-black"
              >
                <MoveLeft />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* BUTTON */}
      <button
        onClick={getRandomWord}
        className="absolute bottom-10 bg-green-400 px-10 py-3 rounded-full font-medium text-black active:scale-95"
      >
        Get word
      </button>
    </>
  );
}

export default Words;
