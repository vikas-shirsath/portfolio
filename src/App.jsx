import './App.css';
import ASCIIText from './component/ASCIIText';
import TextType from './component/TextType';
import PixelTransition from './component/PixelTransition';
import ScrollVelocity from './component/ScrollVelocity';
import Dock from './component/Dock';
import DarkVeil from './component/DarkVeil';
import Shuffle from './component/Shuffle';
import profilePic from './assets/profile pic.jpg';
import { Home, User, Mail, Github, Linkedin, Download } from 'lucide-react';

function App() {
  const dockItems = [
    { icon: <Home size={20} />, label: 'Home', onClick: () => console.log('Home clicked') },
    { icon: <User size={20} />, label: 'About', onClick: () => console.log('About clicked') },
    { icon: <Github size={20} />, label: 'GitHub', onClick: () => window.open('https://github.com/vikas_shirsath', '_blank') },
    { icon: <Linkedin size={20} />, label: 'LinkedIn', onClick: () => window.open('https://www.linkedin.com/in/vikas-shirsath-464453290/', '_blank') },
    { icon: <Mail size={20} />, label: 'Contact', onClick: () => console.log('Contact clicked') },
  ];

  return (
    <div className="portfolio-container bg-[#0a0a0a] text-white min-h-screen font-sans selection:bg-purple-500/30 overflow-x-hidden">
      {/* Hero Section */}
      <section className="hero h-screen flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <DarkVeil
            noiseIntensity={0.02}
            scanlineIntensity={0.1}
            speed={2}
            warpAmount={0.2}
          />
        </div>

        <div className="w-full h-[60vh] relative z-10">
          <ASCIIText
            text="VIKAS SHIRSATH"
            asciiFontSize={10}
            textFontSize={160}
            textColor="#ffffff"
            enableWaves={true}
          />
        </div>

        <div className="mt-8 z-10 text-center">
          <TextType
            text={["Creative Developer", "Problem Solver", "Tech Enthusiast"]}
            typingSpeed={70}
            className="text-2xl md:text-4xl font-light tracking-widest uppercase text-gray-400"
            loop={true}
          />

          <div className="mt-12 flex justify-center">
            <PixelTransition
              firstContent={
                <button className="w-full h-full px-8 py-3 bg-purple-600 text-white font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-purple-700 transition-colors">
                  <Download size={20} /> Download Resume
                </button>
              }
              secondContent={
                <button className="w-full h-full px-8 py-3 bg-white text-purple-600 font-bold rounded-lg flex items-center justify-center gap-2">
                  <Download size={20} /> Download Resume
                </button>
              }
              gridSize={10}
              pixelColor="#ffffff"
              animationStepDuration={0.3}
              style={{ border: 'none', background: 'transparent', width: '260px', height: '60px' }}
              aspectRatio="60px"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section py-24 px-6 md:px-24 flex flex-col md:flex-row items-center gap-12 bg-[#0f0f0f]">
        <div className="profile-img-container w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl border-2 border-purple-500/20">
          <img
            src={profilePic}
            alt="Vikas Shirsath"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="about-text flex-1">
          <h2 className="text-4xl font-bold mb-6 text-purple-500 italic">
            <Shuffle text="About Me" shuffleDirection="down" triggerOnHover={true} />
          </h2>
          <p className="text-xl text-gray-300 leading-relaxed mb-6">
            My work centers on structured problem-solving and secure system design. I value simplicity, thoughtful engineering, and building applications that users can trust.
          </p>
          <div className="border-l-4 border-purple-600 pl-6 my-8 italic text-gray-400">
            “Understanding how systems break is the first step toward building ones that last.”
          </div>
        </div>
      </section>

      {/* Skills Marquee */}
      <section className="skills-marquee py-20 bg-[#0a0a0a] border-y border-white/5">
        <ScrollVelocity
          texts={['CYBER SECURITY', 'JAVA PYTHON C GO', 'SPRING BOOT', 'MYSQL POSTGRESQL', 'AIML', 'DOCKER']}
          velocity={60}
          className="text-6xl md:text-8xl font-black opacity-20 hover:opacity-100 transition-opacity duration-500 text-purple-500"
        />
      </section>

      {/* Featured Works Section */}
      <section className="py-24 px-6 text-center bg-[#0a0a0a]">
        <h2 className="text-4xl font-bold mb-16 text-white uppercase tracking-tighter">
          <Shuffle text="Featured Works" shuffleDirection="up" stagger={0.1} />
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { title: "Quantum UX", desc: "A futuristic user interface design library." },
            { title: "DeepSpace AI", desc: "AI-driven image recognition in outer space." },
            { title: "Velocity Engine", desc: "High-performance physics engine for web applications." }
          ].map((project, i) => (
            <div key={i} className="project-card bg-[#151515] p-10 rounded-[2rem] border border-white/5 hover:border-purple-500/50 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
              <div className="h-48 bg-white/5 rounded-2xl mb-8 group-hover:bg-purple-500/5 transition-colors overflow-hidden flex items-center justify-center">
                <Shuffle text={project.title} className="text-2xl font-black text-gray-600 group-hover:text-purple-400 transition-colors" triggerOnHover={true} />
              </div>
              <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
              <p className="text-gray-400 leading-relaxed font-light">{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dock Navigation */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
        <Dock items={dockItems} magnification={80} distance={150} />
      </div>

      <footer className="py-20 text-center text-gray-600 border-t border-white/5 bg-[#0a0a0a]">
        <p>© 2026 Vikas Shirsath. Built with passion.</p>
      </footer>
    </div>
  );
}

export default App;