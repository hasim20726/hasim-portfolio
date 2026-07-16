import Container from "../components/Container";
import { services } from "../data/services";

function Services() {
  return (
    <section id="services" className="py-32">
      <Container>
        {/* Heading */}
        <div className="text-center">
          <p className="font-medium text-indigo-400">
            My Services
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            What I Can Do For You
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-slate-400">
            I build modern, responsive and user-friendly web experiences.
          </p>
        </div>

        {/* Services Grid */}
        <div className="group mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4 hover:shadow-xl hover:shadow-indigo-500/200">
          {services.map((service) => (
            <div
              key={service.id}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-indigo-500"
            >
              <div className="text-5xl transition-all duration-300 group-hover:scale-110 group-hover:text-indigo-400">
                {service.icon}
              </div>

              <h3 className="mt-6 text-2xl font-bold">
                {service.title}
              </h3>

              <p className="mt-4 text-slate-400">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Services;