interface GameBackgroundProps {
  children: React.ReactNode;
}

export default function GameBackground({ children }: GameBackgroundProps) {
  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Background Sky Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-200 via-cyan-100 to-sky-100"></div>

      {/* Clouds - Top Left */}
      <div className="absolute top-8 left-8 text-4xl opacity-80">
        ☁️ ☁️
      </div>

      {/* Clouds - Top Right */}
      <div className="absolute top-16 right-12 text-5xl opacity-75">
        ☁️ ☁️ ☁️
      </div>

      {/* Sun */}
      <div className="absolute top-12 right-1/4 text-6xl opacity-90">
        ☀️
      </div>

      {/* Hearts Top Right */}
      <div className="absolute top-6 right-8 flex gap-2 text-3xl">
        ❤️ ❤️ ❤️ ❤️ ❤️
      </div>

      {/* Ground/Grass */}
      <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-green-700 via-green-600 to-green-500"></div>

      {/* Tree Right */}
      <div className="absolute bottom-24 right-12 text-8xl">
        🌳
      </div>

      {/* Mushrooms */}
      <div className="absolute bottom-24 left-16 text-6xl">
        🍄
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
