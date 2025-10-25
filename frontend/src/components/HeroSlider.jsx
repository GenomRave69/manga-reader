import React from "react";

const slides = [
  {
    title: "Solo Leveling",
    image: "/images/solo.svg",
    description: "Потужний хантер на шляху самовдосконалення.",
  },
  {
    title: "Tower of God",
    image: "/images/tower.svg",
    description: "Високий баштовий світ і неймовірні випробування.",
  },
  {
    title: "The Beginning After The End",
    image: "/images/tbate.svg",
    description: "Король повертається у новому світі магії.",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-96 overflow-hidden rounded-xl shadow-lg">
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-700 ${
            current === idx ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-96 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-8">
            <h2 className="text-3xl font-bold text-white mb-2">
              {slide.title}
            </h2>
            <p className="text-gray-200 text-lg mb-4">{slide.description}</p>
          </div>
        </div>
      ))}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            className={`w-3 h-3 rounded-full ${
              current === idx ? "bg-indigo-500" : "bg-gray-400"
            }`}
            onClick={() => setCurrent(idx)}
          />
        ))}
      </div>
    </div>
  );
}
