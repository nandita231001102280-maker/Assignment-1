import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import About from "./components/About.jsx";
import Education from "./components/Education.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Header name="Nandita" title="BCA (Hons) student" />
      <main>
        <About />
        <Education />
        <Skills />
        <Contact />
      </main>
      <Footer name="Nandita" />
    </>
  );
}
