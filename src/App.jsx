import { LanguageProvider } from "./context/LanguageContext";
import Navbar from "./components/Navbar";
import Sobremi from "./sections/Sobremi";
import Experiencia from "./sections/Experiencia";
import Proyectos from "./sections/Proyectos";
import Contacto from "./sections/Contacto";

function App() {
  return (
    <LanguageProvider>
      <div className="bg-[#070b10] min-h-screen text-slate-200">
        <Navbar />
        <Sobremi />
        <Experiencia />
        <Proyectos />
        <Contacto />
      </div>
    </LanguageProvider>
  );
}

export default App;
