import Container from "../components/Container";
import { skills } from "../data/skills";

function Skills() {
  return (
    <section id="skills" className="py-32">
      <Container>
        {/* Heading */}
        <div className="text-center">
          <p className="font-medium text-indigo-400">
            My Skills
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            Technologies I Work With
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            These are the technologies and tools that I use to build modern web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.id} 
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-indigo-500"
            >
              <div className="text-5xl">
                {skill.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                {skill.name}
              </h3>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Skills;