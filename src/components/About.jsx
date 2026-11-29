function About({ content }) {
  return (
    <section id="about" className="section">
      <h2>{content.title}</h2>

      <div className="about-content">
        {content.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

export default About;
