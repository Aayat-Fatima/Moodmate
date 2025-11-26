import { moodSongs } from "../data/songs";

import { quotes } from "../data/quotes";

import React, { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";
import Sentiment from "sentiment";

const MoodDetector = () => {
  const videoRef = useRef(null);
  const [mood, setMood] = useState("");
  const [loading, setLoading] = useState(false);
  const [textInput, setTextInput] = useState("");
  const sentiment = new Sentiment();

  // Load models
  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "./models";
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
    };
    loadModels();
  }, []);

  // Start webcam
  const startVideo = async () => {
    setLoading(true);
    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        videoRef.current.srcObject = stream;
      })
      .catch(err => console.error("Camera Error:", err));
  };

  // Detect face emotion
  const detectEmotion = async () => {
    const detections = await faceapi
      .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();

    if (detections && detections.expressions) {
      const exp = detections.expressions;
      const detectedMood = Object.keys(exp).reduce((a, b) => exp[a] > exp[b] ? a : b);
      setMood(detectedMood);
    } else {
      setMood("No face detected 😶");
    }
    setLoading(false);
  };

  // Analyze text mood
  const analyzeText = () => {
    const result = sentiment.analyze(textInput);
    if (result.score > 0) setMood("happy");
    else if (result.score < 0) setMood("sad");
    else setMood("neutral");
  };

  // Mood-based recommendations
  const getRecommendation = () => {
    if (!mood) return null;
    const recs = {
      happy: {
        song: "“Happy” by Pharrell Williams 🎶",
        quote: "Keep smiling, it makes people wonder what you’re up to!",
      },
      sad: {
        song: "“Fix You” by Coldplay 🎧",
        quote: "Even the darkest night will end and the sun will rise ☀️",
      },
      angry: {
        song: "“Let It Be” by The Beatles 🎵",
        quote: "Take a deep breath. Calm is power 💫",
      },
      neutral: {
        song: "“Viva La Vida” by Coldplay 🎶",
        quote: "Every day may not be good, but there’s something good in every day 🌸",
      },
    };
    const key = Object.keys(recs).find(k => mood.includes(k)) || "neutral";
    return recs[key];
  };

  const recommendation = getRecommendation();
  const randomQuote =
  quotes[mood] &&
  quotes[mood][Math.floor(Math.random() * quotes[mood].length)];

  const randomSong =
  moodSongs[mood] &&
  moodSongs[mood][Math.floor(Math.random() * moodSongs[mood].length)];



  return (
    <section className="py-20 bg-gradient-to-br from-purple-100 via-pink-100 to-yellow-100 text-center">
      <h2 className="text-4xl font-bold mb-8 text-gray-800">🎭 Detect Your Mood</h2>

      {/* Camera section */}
      <div className="flex flex-col items-center space-y-6">
        <video ref={videoRef} autoPlay muted width="320" height="240" className="rounded-xl shadow-lg" />
        <div className="flex space-x-4">
          <button onClick={startVideo} className="px-6 py-3 bg-indigo-500 text-white rounded-full hover:scale-105 transition">
            Start Camera
          </button>
          <button onClick={detectEmotion} className="px-6 py-3 bg-pink-500 text-white rounded-full hover:scale-105 transition">
            Detect Mood
          </button>
        </div>
      </div>

      {/* Text-based mood detection */}
      <div className="mt-10">
        <input
          type="text"
          placeholder="Type how you feel..."
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          className="px-4 py-2 w-80 rounded-full border focus:outline-none"
        />
        <button
          onClick={analyzeText}
          className="ml-3 px-5 py-2 bg-green-500 text-white rounded-full hover:scale-105 transition"
        >
          Analyze
        </button>
      </div>

      {/* Result */}
      <div className="mt-10">
        {loading ? (
          <p className="text-gray-600">Loading models...</p>
        ) : (
          mood && (
            <div className="bg-white shadow-xl rounded-2xl p-8 inline-block">
              <h3 className="text-2xl font-bold mb-4">Your Mood: <span className="text-pink-500">{mood}</span></h3>
              {recommendation && (
                <>
                  {/* <p className="text-lg mb-2">🎶 Song: {recommendation.song}</p> */}
                  {randomSong && (
  <p className="text-lg mb-2">
    🎶 Song:
    <a
      href={randomSong.link}
      target="_blank"
      rel="noopener noreferrer"
      className="text-indigo-600 underline ml-1 hover:text-pink-600"
    >
      {randomSong.title}
    </a>
  </p>
)}

                  <p className="text-lg">💬 Quote: “{randomQuote || recommendation.quote}”</p>
                </>
              )}
            </div>
          )
        )}
      </div>
    </section>
  );
};

export default MoodDetector;
