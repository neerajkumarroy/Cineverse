import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Discover from "./components/Discover/Discover";
import Universe from "./components/Universe/Universe";
import Originals from "./components/Originals/Originals";
import Experience from "./components/Experience/Experience";
import Footer from "./components/Footer/Footer";

import "./App.css";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Discover />
        <Universe />
        <Originals />
        <Experience />
      </main>

      <Footer />
    </>
  );
}

export default App;
