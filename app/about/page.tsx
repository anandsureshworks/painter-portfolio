export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">About the Artist</h1>

      <div className="prose prose-gray max-w-none">
        <div className="bg-gray-100 rounded-lg aspect-[3/2] mb-8 flex items-center justify-center text-gray-400 text-sm">
          Artist photo placeholder
        </div>

        <p className="text-gray-600 leading-relaxed mb-4">
          Hello! I&apos;m an amateur painter based in a quiet corner of the world, finding joy in translating
          the beauty around me onto canvas. My work spans landscapes, florals, and urban scenes &mdash;
          whatever catches my eye and stirs something inside.
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          I work primarily with oils and watercolors, drawn to how each medium captures light differently.
          Oil painting lets me build rich, textured layers, while watercolor rewards spontaneity and the
          happy accidents that come with letting pigment flow.
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          This portfolio is a collection of my favorite pieces. If something speaks to you, I&apos;d love
          to hear about it &mdash; feel free to reach out through the contact page.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Thank you for visiting!
        </p>
      </div>
    </div>
  );
}
