import Hero from "./components/Hero";
import ProjectAlbumStack from "./components/ProjectAlbumStack";
import { projects } from "./data/projects";

export default function ProjectsPage() {
  return (
    <main style={{ padding: "2rem 1rem", display: "grid", gap: "1.5rem" }}>
      <Hero showIntro={false} />
      <ProjectAlbumStack projects={projects} />
    </main>
  );
}