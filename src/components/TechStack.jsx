
import { useState } from "react";
import "./TechStack.css";

function TechStack({ content }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const technologies = content.groups.flatMap((group) =>
    group.items.map((item) => ({
      name: item,
      category: group.name,
    }))
  );

  const firstRow = technologies;
  const secondRow = [...technologies].reverse();

  const renderTrack = (items, direction) => (
    <div className={`tech-marquee-track ${direction}`}>
      {[0, 1].map((copy) => (
        <div
          className="tech-marquee-group"
          key={copy}
          aria-hidden={copy === 1}
        >
          {items.map((technology, index) => (
            <span
              className="tech-item"
              key={`${copy}-${technology.name}-${index}`}
            >
              <span className="tech-item-dot" />
              {technology.name}
            </span>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <section id="stack" className="section tech-stack-section">
      <div className="tech-stack-header">
        <div>
          <h2>{content.title}</h2>
          <p>{content.subtitle}</p>
        </div>

        <button
          className="tech-stack-toggle"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
        >
          {isExpanded ? content.hideAllLabel : content.showAllLabel}
          <span>{isExpanded ? "−" : "+"}</span>
        </button>
      </div>

      <div className="tech-marquee">
        <div className="tech-marquee-row">
          {renderTrack(firstRow, "move-left")}
        </div>

        <div className="tech-marquee-row">
          {renderTrack(secondRow, "move-right")}
        </div>
      </div>

      {isExpanded && (
        <div className="tech-stack-expanded">
          {content.groups.map((group) => (
            <div className="tech-stack-category" key={group.name}>
              <h3>{group.name}</h3>
              <div className="tech-stack-items">
                {group.items.map((item) => (
                  <span className="tech-stack-tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default TechStack;
