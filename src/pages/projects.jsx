import { Header } from "../components/header";
import { ProjectCard } from "../components/project-card";
import "../css/projects.css";

export function Projects() {
  return (
    <div className="projects">
      <Header></Header>
      <section>
        <main className="projects-main-content">
          <ProjectCard
            img={"/project-example.jpg"}
            title={"This is a project"}
            subtitle={
              "Actually, there's no real project around here, sorry..."
            }
          ></ProjectCard>
          <ProjectCard
            img={"/project-example-two.jpg"}
            title={"This is another project, i guess..."}
            subtitle={
              "I just said, there's no real project around here."
            }
          ></ProjectCard>
          <ProjectCard
            img={"/project-example-three.jpg"}
            title={"This is a... Even more?"}
            subtitle={
              "No projects, i told you."
            }
          ></ProjectCard>
        </main>
      </section>
    </div>
  );
}
