function Projects({ content }) {
  return (
    <section id="projects" className="section">
      <h2>{content.title}</h2>

      <div className="projects-grid">
        {content.items.map((project) => (
          <article className="project-card" key={project.title}>
            <p className="project-category">{project.category}</p>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <ul className="technology-list">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>

            <span className="project-status">{project.status}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
