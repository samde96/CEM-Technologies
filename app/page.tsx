"use client";

import { navItems } from "@/data";
import Hero from "@/components/Hero";
import Grid from "@/components/Grid";
import Footer from "@/components/Footer";
import Clients from "@/components/Clients";
import Approach from "@/components/Approach";
import Experience from "@/components/Experience";
import RecentProjects from "@/components/RecentProjects";
import { FloatingNav } from "@/components/ui/FloatingNavbar";
import VideoPortfolio from "@/components/VideoPortfolio";
import Technologies from "@/components/Technologies";
import Canva from "@/components/Canva";

const Home = () => (
  <main className="relative bg-black-100 flex justify-center items-center flex-col  mx-auto sm:px-10 px-5 overflow-clip">
    <div className="max-w-7xl w-full ">
      <FloatingNav navItems={navItems} />

      <Hero />
      <Grid />

      <RecentProjects />
      <Clients />
      <Technologies />
      <Experience />
      <Approach />
      <VideoPortfolio />

      <div className="mt-5 mb-8 ">
        <Canva />
      </div>
      <Footer />
    </div>
  </main>
);

export default Home;
