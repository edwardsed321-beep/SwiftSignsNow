export function ImageBreak() {
  return (
    <section className="relative h-[60vh] lg:h-[70vh] overflow-hidden bg-gradient-to-br from-navy-900 via-navy-950 to-electric-900">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500 rounded-full blur-3xl" />
      </div>

      <div className="relative h-full flex items-center justify-center">
        <div className="text-center px-6">
          <h2 className="text-white text-shadow-lg fade-in-up">
            Built to Be Seen.
          </h2>
          <div className="mt-6 w-24 h-1 bg-electric-500 mx-auto" />
        </div>
      </div>
    </section>
  );
}
