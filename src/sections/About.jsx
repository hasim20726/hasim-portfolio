import profileImg from "../assets/profile.png";
import Container from "../components/Container";

function About() {
  return (
    <section id="about" className="py-32">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 items-center">

          {/* Left Side */}
          <div className="flex justify-center">
            <div className="h-80 w-80 overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
            <img
              src={profileImg}
              alt="Profile"
              className="h-full w-full object-cover transition duration-500 hover:scale-140"
            />
            </div>
          </div>

          {/* Right Side */}
          <div>
            <p className="text-indigo-400 font-medium">
              About Me
            </p>

            <h2 className="mt-4 text-4xl font-bold">
              Turning Ideas Into Interactive Web Experiences
            </h2>

            <p className="mt-6 text-slate-400 leading-8">
              I'm Hasim Khan, a BCA student and aspiring frontend developer.
              I love building modern web applications with JavaScript and React.
              My goal is to become job-ready and work on real-world projects.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-2xl font-bold">20+</h3>
                <p className="text-slate-400">Projects Built</p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <h3 className="text-2xl font-bold">1+</h3>
                <p className="text-slate-400">Years Learning</p>
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}

export default About;