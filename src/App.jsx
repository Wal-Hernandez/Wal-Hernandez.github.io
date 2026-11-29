
import { useState } from "react";
import { content } from "./data/content";
import "./App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Experience from "./components/Experience";

function App() {
  const [language, setLanguage] = useState("en");
  const [theme, setTheme] = useState("dark");

  const t = content[language];
  const toggleTheme = () => {
    setTheme((current) => current === "dark" ? "light" : "dark");
  };

  return (
    <div className="app" lang={language} data-theme={theme}>
      <Header
        content={t.nav}
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onThemeChange={toggleTheme}
      />

      <main>
        <Hero content={t.hero} />
        <About content={t.about} />
        <Experience content={t.experience} />
        <TechStack content={t.stack} />
        <Projects content={t.projects} />
        <Contact content={t.contact} />
      </main>

      <footer className="footer">
        <p>{t.footer}</p>
      </footer>
    </div>
  );
}

export default App;