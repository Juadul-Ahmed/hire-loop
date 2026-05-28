import SearchHero from "@/components/Banner";
import JobBoardHero from "@/components/Banner";
import HeroBanner from "@/components/Banner";
import GlobeStats from "@/components/GlobeStats";
import Image from "next/image";

export default function Home() {
  return (
    <div >
    <JobBoardHero/>
     <GlobeStats/>
    </div>
  );
}
