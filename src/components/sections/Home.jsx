import { RevealOnScroll } from "../RevealOnScroll";

export const Home = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative"
    >
      <RevealOnScroll>
        <div className="text-center z-10 px-4">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-500 to-cyan-200 bg-clip-text text-transparent  leading-right">
            Hi, I'm z3yn.Tech
          </h1>
          <p className="text-gray-400 text-lg mt-8 mb-8 max-w-lg mx-auto">
            I build fast, scalable web apps with clean code and modern tooling.
            Currently focused on the MERN stack, always learning what's next.
          </p>

          <div className="flex justify-center space-x-6">
            <a
              href="#projects"
              className="bg-blue-950 text-white py-3 px-6 rounded font-medium transition ralative overflow-hidden 
                        hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(59, 130, 146, 0.4)]"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="border border-blue-900/50 text-blue-900 py-3 px-6 rounded font-medium transition-all duration-200
                        hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(59, 130, 146, 0.4)] hover:bg-blue-900/10"
            >
              Contact Me
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
