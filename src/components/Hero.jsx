
import "./Hero.css";

function Hero({ content }) {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-greeting">{content.greeting}</p>

        <h1>{content.title}</h1>

        <p className="hero-description">
          {content.description}
        </p>

        <p className="hero-location">{content.location}</p>

        <div className="hero-actions">
          <a href="#projects" className="button button-primary">
            {content.projectsCta}
          </a>

          <a href="#contact" className="button button-secondary">
            {content.contactCta}
          </a>
        </div>
      </div>

      <div className="hero-image-container">
        <img
          src={`${import.meta.env.BASE_URL}walhernandez.jpg`}
          alt="Walter Hernández"
          className="hero-image"
        />
      </div>
    </section>
  );
}

export default Hero;
