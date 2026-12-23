import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Planos from "./Components/Planos";
import Banner from "./Components/Banner";
import Footer from "./Components/Footer";




export default function Home() {
  return (
    <div >
      <Navbar />
      <Hero />
      <Planos/>
      <Banner/>
      <Footer />
    </div>
  );
}
