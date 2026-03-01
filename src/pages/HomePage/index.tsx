import Hero from "../../components/Hero";
import ProjectCard from "../../components/ProjectCard";
import { projects } from "../../data/projects";
import {
  ProjectsSection,
  SectionHeader,
  SectionLabel,
  SectionTitle,
  ProjectsGrid,
  ContactSection,
  ContactTitle,
  ContactText,
  ContactEmail,
} from "./HomePage.styles";

function HomePage() {
  return (
    <>
      <Hero />
      <ProjectsSection id="projects">
        <SectionHeader>
          <SectionLabel>My Work</SectionLabel>
          <SectionTitle>Featured Projects</SectionTitle>
        </SectionHeader>
        <ProjectsGrid>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ProjectsGrid>
      </ProjectsSection>
      <ContactSection id="contact">
        <ContactTitle>Get in Touch</ContactTitle>
        <ContactText>
          For opportunities or collaboration, email me at{" "}
          <ContactEmail href="mailto:dev.dyrnes@gmail.com">
            dev.dyrnes@gmail.com
          </ContactEmail>
          .
        </ContactText>
      </ContactSection>
    </>
  );
}

export default HomePage;
