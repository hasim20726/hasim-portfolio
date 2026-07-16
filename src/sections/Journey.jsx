import Container from "../components/Container";
import { journey } from "../data/journey";

function Timeline() {
  return (
    <section id="journey" className="py-32">
      <Container>
        <div className="text-center">
          <p className="font-medium text-indigo-400">
            My Journey
          </p>

          <h2 className="mt-4 text-4xl font-bold">
            My Coding Timeline
          </h2>
        </div>

        <div className="mx-auto mt-20 max-w-3xl">
          {journey.map((item) => (
            <div
              key={item.id}
              className="relative mb-12 border-l border-white/20 pl-10"
            >
              <div className="absolute -left-3 top-2 h-6 w-6 rounded-full bg-indigo-500"></div>

              <span className="text-indigo-400">
                {item.year}
              </span>

              <h3 className="mt-2 text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-3 text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Timeline;