import React, { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [word, setWord] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem("my_dictionary");
    if (data) setSaved(JSON.parse(data));
  }, []);

  useEffect(() => {
    localStorage.setItem("my_dictionary", JSON.stringify(saved));
  }, [saved]);

  const searchWord = async () => {
    if (!word.trim()) return alert("Please enter a word");
    setLoading(true);
    setResult(null);
    try {
      const dictRes = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
      );
      const dictData = await dictRes.json();

      const meaning =
        dictData[0]?.meanings[0]?.definitions[0]?.definition || "Not found";

      const transRes = await fetch(
        `https://api.mymemory.translated.net/get?q=${word}&langpair=en|hi`
      );
      const transData = await transRes.json();

      const hindi =
        transData?.responseData?.translatedText || "Not found";

      setResult({ word, meaning, hindi });
    } catch (err) {
      alert("API error or word not found");
    }
    setLoading(false);
  };

  const saveWord = () => {
    if (!result) return;
    setSaved((prev) => [result, ...prev]);
    alert("Saved!");
  };

  const deleteWord = (i) => {
    const updated = [...saved];
    updated.splice(i, 1);
    setSaved(updated);
  };

  return (
    <div className="site-wrapper">
      {/* ===== Header ===== */}
      {/* Header */}
<header className="site-header">
  <div className="header-inner">
    {/* Smart Dictionary LEFT */}
    <div className="brand">
      <span className="logo-icon">📘</span>
      <span className="logo-text">Smart Dictionary</span>
    </div>

    {/* Navigation RIGHT */}
    <nav className="nav-links right-nav">
      <a href="#">Home</a>
      <a href="#">Search</a>
      <a href="#">Saved</a>
      <a href="#">Contact</a>
    </nav>
  </div>
</header>


      {/* ===== Main Content ===== */}
      <main className="main-content">
        <div className="app">
          <h1>📘 Dictionary App (Live API)</h1>

          <div className="search-box">
            <input
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder="Enter English word..."
            />
            <button onClick={searchWord}>Search</button>
          </div>

          {loading && <p className="loading">Loading...</p>}

          {result && (
            <div className="result-card">
              <h2>{result.word}</h2>
              <p>
                <b>English Meaning:</b> {result.meaning}
              </p>
              <p>
                <b>Hindi Meaning:</b> {result.hindi}
              </p>
              <button onClick={saveWord}>Save Word</button>
            </div>
          )}

          <h2>📂 My Saved Words</h2>

          <ul className="saved-list">
            {saved.map((item, i) => (
              <li key={i}>
                <span>
                  <b>{item.word}</b> → {item.hindi}
                </span>
                <button onClick={() => deleteWord(i)}>❌</button>
              </li>
            ))}
          </ul>
        </div>
      </main>

      {/* ===== Footer ===== */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-col">
            <h3>Smart Dictionary</h3>
            <p>
              A modern English-Hindi dictionary app built with React and Live APIs
            </p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <a href="#">Home</a>
            <a href="#">Search</a>
            <a href="#">Saved Words</a>
            <a href="#">Contact</a>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <p>Email: support@smartdictionary.com</p>
            <p>India</p>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} Smart Dictionary. All rights reserved.
        </div>
      </footer>
    </div>
  );
}