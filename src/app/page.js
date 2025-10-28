import ExploreCareerPaths from "./components/ExploreCareerPaths";
import FeaturedCareers from "./components/FeaturedCareers";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <FeaturedCareers />
      <ExploreCareerPaths />
    </div>
  );
}
