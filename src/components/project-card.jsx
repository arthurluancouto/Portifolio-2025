import "../css/project-card.css"

export function ProjectCard({ img, title, subtitle}) {
  return (
    <div className="project-card">
      <a href="/" className="project-card-content">
        <img src={img} alt="Project image" />
        <div className="project-card-info">
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
      </a>
    </div>
  );
}
