import Container from "../components/Container";
import { projects } from "../data/projects";

function Projects() {
  return (
    <section id="projects" className="py-32">
      <Container>
        <div className="text-center">
          <p className="font-medium text-indigo-400">
            My Projects
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Things I've Built
          </h2>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-60 w-full object-cover transition-transform duration-500 hover:scale-105"
              />

              <div className="p-8">
                <h3 className="text-3xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-4 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-indigo-500/20 px-4 py-2 text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <div className="mt-8 flex gap-4">
                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-xl border border-white/10 px-5 py-3"
                        >
                            GitHub
                        </a>
                    )}
                    {project.live && (
                        <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-xl bg-indigo-500 px-5 py-3"
                        >
                            Live Demo
                        </a>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Projects;