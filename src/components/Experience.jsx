
function Experience({ content }) {
  return (
    <section id="experience" className="section experience-section">
      <div className="experience-title">
        <div>
          <h2>{content.title}</h2>
          <p>{content.subtitle}</p>
        </div>
        <span className="experience-label">CAREER PATH</span>
      </div>

      <div className="experience-timeline">
        {content.items.map((item, index) => (
          <article className="experience-item" key={item.company}>
            <div className="experience-marker">
              <span className={index === 0 ? "marker-dot active" : "marker-dot"} />
              <span className="timeline-line" />
            </div>

            <div className="experience-date">
              {item.period}
            </div>

            <div className="experience-card">
              <div className="experience-card-header">
                <div>
                  <h3>{item.company}</h3>
                  <span className="experience-role">{item.role}</span>
                </div>

                {index === 0 && (
                  <span className="current-badge">
                    {content.currentLabel}
                  </span>
                )}
              </div>

              <p className="experience-description">
                {item.description}
              </p>

              <div className="experience-technologies">
                {item.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
