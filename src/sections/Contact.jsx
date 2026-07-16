import Container from "../components/Container";

function Contact() {
  return (
    <section id="contact" className="py-32">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <p className="font-medium text-indigo-400">
              Get In Touch
            </p>

            <h2 className="mt-4 text-4xl font-bold">
              Let's Work Together
            </h2>

            <p className="mt-6 text-slate-400">
              Interested in working together or discussing an opportunity? Feel free to reach out.
            </p>
          </div>

          <form className="mt-16 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <div className="grid gap-6 md:grid-cols-2">
              <input
                type="text"
                placeholder="Your Name"
                className="rounded-2xl border border-white/10 bg-transparent p-4 outline-none"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="rounded-2xl border border-white/10 bg-transparent p-4 outline-none"
              />
            </div>

            <textarea
              placeholder="Your Message"
              rows="6"
              className="mt-6 w-full rounded-2xl border border-white/10 bg-transparent p-4 outline-none"
            ></textarea>

            <button
              className="mt-6 rounded-2xl bg-indigo-500 px-8 py-4 font-medium transition hover:scale-105"
            >
              Send Message
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}

export default Contact;