
function Header({
  content,
  language,
  onLanguageChange,
  theme,
  onThemeChange,
}) {
  const nextThemeLabel = theme === "dark"
    ? (language === "en" ? "Light mode" : "Modo claro")
    : (language === "en" ? "Dark mode" : "Modo oscuro");

  return (
    <header className="header">
      <a href="#home" className="logo">
        WH.
      </a>

      <nav>
        <a href="#about">{content.about}</a>
        <a href="#stack">{content.stack}</a>
        <a href="#projects">{content.projects}</a>
        <a href="#contact">{content.contact}</a>
      </nav>

      <div className="header-controls">
        <button
          className="theme-button"
          onClick={onThemeChange}
          aria-label={nextThemeLabel}
          title={nextThemeLabel}
        >
          {theme === "dark" ? "☀" : "☾"}
        </button>

        <button
          className="language-button"
          onClick={() =>
            onLanguageChange(language === "en" ? "es" : "en")
          }
        >
          {language === "en" ? "ES" : "EN"}
        </button>
      </div>
    </header>
  );
}

export default Header;
