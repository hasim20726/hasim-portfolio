function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <div>
          <h3 className="text-2xl font-bold">
            Hasim Khan
          </h3>

          <p className="mt-2 text-slate-400">
            Frontend Developer | React Developer
          </p>
        </div>

        <p className="text-slate-400">
          © 2026 Hasim Khan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;