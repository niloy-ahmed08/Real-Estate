import Aboutus from "../Feauture/Aboutus"
import ContactUs from "../Feauture/ContactUs"
import Hero from "../Feauture/Hero"
import OurServices from "../Feauture/OurServices"
import Properties from "../Feauture/Properties"
import WhyChooseUs from "../Feauture/WhyChooseUs"



const Home = () => {
  return (
    <div>
      <Hero/>
      <Aboutus/>
      <Properties/>
      <WhyChooseUs/>
      <OurServices/>
      <ContactUs/>
    </div>
  )
}

export default Home
