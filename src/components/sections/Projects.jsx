import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen flex items-center justify-center py-20 relative"
    >
      <RevealOnScroll>
        <div className="max-w-5xl mx-auto text-center z-10 px-4">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-300 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              className="glass p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:bg-blue-500/20 
                                    hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition-all"
            >
              <h3 className="text-xl font-bold mb-2">Cloud Platform</h3>
              <p className="text-gray-300 mb-4">
                Scalable cloud infrastructure management with real-time
                monitoring and automated scaling.
              </p>
              <div className="flex flex-wrap gap-2 mb-12">
                {["React", "Node.js", "AWS", "Docker"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm cursor-pointer
                                                    hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-center items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors border border-white/5 py-3 px-6 rounded-xl 
                  hover:border-blue-500 hover:bg-blue-700/20 cursor-pointer"
                >
                  View Project →
                </a>
              </div>
            </div>

            <div
              className="glass p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:bg-blue-500/20 
                                    hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition-all"
            >
              <h3 className="text-xl font-bold mb-2">AI Analytics Dashboard</h3>
              <p className="text-gray-300 mb-4">
                ML-powered data visualization platform predictive analytics and
                interactive reports.
              </p>
              <div className="flex flex-wrap gap-2 mb-12">
                {["Python", "TensorFlow", "D3.js", "Flask"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm cursor-pointer
                              hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-center items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors border border-white/5 py-3 px-6 rounded-xl 
                  hover:border-blue-500 hover:bg-blue-700/20 cursor-pointer"
                >
                  View Project →
                </a>
              </div>
            </div>

            <div
              className="glass p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:bg-blue-500/20 
                        hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition-all"
            >
              <h3 className="text-xl font-bold mb-2">E-Commerce Web App</h3>
              <p className="text-gray-300 mb-4">
                Full-stack e-commerce with modern UI, secure payments,
                integration, and customizable product inventory.
              </p>
              <div className="flex flex-wrap gap-2 mb-12">
                {["Next.js", "TypeScript", "Stripe", "PostgreSQL"].map(
                  (tech, key) => (
                    <span
                      key={key}
                      className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm cursor-pointer
                                 hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition-all"
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>
              <div className="flex justify-center items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors border border-white/5 py-3 px-6 rounded-xl 
                  hover:border-blue-500 hover:bg-blue-700/20 cursor-pointer"
                >
                  View Project →
                </a>
              </div>
            </div>

            <div
              className="glass p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:bg-blue-500/20 
                        hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition-all"
            >
              <h3 className="text-xl font-bold mb-2">Real-Time Chat App</h3>
              <p className="text-gray-300 mb-4">
                Scalable chat platform supporting real-time messaging, presence,
                and group chat features.
              </p>
              <div className="flex flex-wrap gap-2 mb-12">
                {["Socket.IO", "Express", "React", "Redis"].map((tech, key) => (
                  <span
                    key={key}
                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm cursor-pointer
                              hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.2)] transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex justify-center items-center">
                <a
                  href="#"
                  className="text-blue-400 hover:text-blue-300 transition-colors border border-white/5 py-3 px-6 rounded-xl 
                  hover:border-blue-500 hover:bg-blue-700/20 cursor-pointer"
                >
                  View Project →
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
