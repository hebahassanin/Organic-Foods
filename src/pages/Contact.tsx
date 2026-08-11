import PageHero from "../components/PageHero";
import heroImg from "../assets/images/contactSectionImg/HeroImg.jpeg";
import ContactInfo from "../sections/contact/ContactInfo";
import SendMessage from "../sections/contact/SendMessage";
import FAQ from "../sections/contact/FAQ";


export default function Contact() {
  return (
    <>
     <PageHero title="Contact Us" subtitle="Get In Touch" 
     description="We're here to answer your questios and help you find the freshest organic products." 
     image={heroImg} buttonText="Get In Touch"/>
     <ContactInfo/>
     <SendMessage/>
     <FAQ/>
    </>
  )
}
