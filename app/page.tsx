import Nav from "@/components/Nav";
import Story from "@/components/Story/Story";
import Skills from "@/components/Skills/Skills";
import Services from "@/components/Services/Services";
import ProjectsStack from "@/components/Projects/ProjectsStack";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Story />
        <Skills />
        <Services />
        <ProjectsStack />
      </main>
    </>
  );
}
