export const featuredCharts = [
  {
    title: "Top Songs Philippines",
    image: "/topsongp.png",
    description: "Your weekly update of the most played tracks in the Philippines.",
  },
  {
    title: "Top 50 Philippines",
    image: "/top50.png",
    description: "Your daily update of the most played tracks in the Philippines.",
  },
  {
    title: "Top 50 Global",
    image: "/50global.png",
    description: "Your daily update of the most popular tracks around the world.",
  },
];

export default function FeaturedCharts() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {featuredCharts.map((chart) => (
        <article
          key={chart.title}
          className="group rounded-lg bg-[#181818] p-3 transition hover:bg-[#282828]"
        >
          <div className="relative mb-3">
            <img
              src={chart.image}
              alt={chart.title}
              className="aspect-square w-full rounded-md object-cover"
            />

            <button
              type="button"
              aria-label={`Play ${chart.title}`}
              className="absolute bottom-2 right-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#1ed760] text-black opacity-0 shadow-lg transition group-hover:translate-y-0 group-hover:opacity-100"
            >
              <svg viewBox="0 0 24 24" className="ml-1 h-6 w-6 fill-current" aria-hidden="true">
                <path d="M7 4.5v15l12-7.5z" />
              </svg>
            </button>
          </div>

          <h3 className="text-sm font-bold">{chart.title}</h3>
          <p className="mt-2 line-clamp-2 text-xs text-gray-400">{chart.description}</p>
        </article>
      ))}
    </div>
  );
}
