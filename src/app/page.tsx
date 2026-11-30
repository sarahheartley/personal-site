import { About } from "@/components/sections/About";
import { GameDev } from "@/components/sections/GameDev";
import { Hero } from "@/components/sections/Hero";
import { ProjectsLink } from "@/components/sections/Projects";
import { features } from "@/config/portfolio";

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectsLink />
      {features.gameDev && <GameDev />}
      <About />
    </>
  );
}
