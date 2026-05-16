const photos = [
  {
    caption: "Bali is love",
    color: "from-orange-500/20 to-yellow-500/20",
  },
  {
    caption: "Rogue comics merch",
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    caption: "One with abnux",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    caption: "The inner circle",
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    caption: "Sobo",
    color: "from-red-500/20 to-orange-500/20",
  },
  {
    caption: "Making comics",
    color: "from-indigo-500/20 to-purple-500/20",
  },
  {
    caption: "The boys",
    color: "from-yellow-500/20 to-amber-500/20",
  },
  {
    caption: "Hosting fun design sessions",
    color: "from-teal-500/20 to-green-500/20",
  },
  {
    caption: "Verak paglus",
    color: "from-pink-500/20 to-rose-500/20",
  },
  {
    caption: "Last day at Blinkit",
    color: "from-sky-500/20 to-blue-500/20",
  },
  {
    caption: "Gave a talk at IIT Guwahati",
    color: "from-violet-500/20 to-purple-500/20",
  },
  {
    caption: "One with the team at Blinkit",
    color: "from-emerald-500/20 to-teal-500/20",
  },
];

export default function PhotoGrid() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-sm uppercase tracking-widest text-muted mb-4 text-center">
          Life&apos;s great
        </h2>
        <p className="text-3xl font-bold text-center mb-16">:)</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo, index) => (
            <div
              key={index}
              className={`photo-item aspect-square bg-gradient-to-br ${photo.color} bg-card border border-card-border flex items-end p-4`}
            >
              <p className="text-sm text-foreground font-medium">
                {photo.caption}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
