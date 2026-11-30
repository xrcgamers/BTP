import Hero from "../components/home/Hero";
import Transformation from "../components/home/Transformation";
import WhoWeAre from "../components/home/WhoWeAre";
import FiveFoundations from "../components/home/FiveFoundations";
import ProgramsSection from "../components/home/ProgramsSection";
import MomentsGallery from "../components/gallery/MomentsGallery";
import UpcomingEvents from "../components/home/UpcomingEvents";
import StoriesSection from "../components/home/StoriesSection";
import GetInvolvedSection from "../components/home/GetInvolvedSection";
import DonateSection from "../components/home/DonateSection";
import HomeSectionTransitions from "../components/home/HomeSectionTransitions";
import "../styles/hero-window-gallery-scale.css";

export default function HomePage() {
  return (
    <>
      <HomeSectionTransitions />
      <Hero />
      <Transformation />
      <WhoWeAre />
      <FiveFoundations />
      <ProgramsSection />
      <MomentsGallery />
      <UpcomingEvents />
      <StoriesSection />
      <GetInvolvedSection />
      <DonateSection />
    </>
  );
}
