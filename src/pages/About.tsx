import PageHero from "../components/PageHero";
import heroImg from "../assets/images/aboutSectionImg/HeroImg.jpeg"
import MissionVission from "../sections/about/MissionVision";
import OurImpact from "../sections/about/OurImpact";
import OurStory from "../sections/about/OurStory";
import OurTeam from "../sections/about/OurTeam";
import WhyChooseUs from "../sections/about/WhyChooseUs";


export default function About() {
  return (
    <>
      <PageHero title="About Us" subtitle="About Us" 
        description="We believe healthy living starts with fresh,
        natural, and sustainably sourced food." 
        image={heroImg} 
        buttonText="Learn More"/>
      <OurStory/>
      <MissionVission/>
      <WhyChooseUs/>
      <OurImpact/>
      <OurTeam/>
    </>
  )
}
