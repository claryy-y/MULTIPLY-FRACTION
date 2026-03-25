import GameBackground from './GameBackground';

interface HomeScreenProps {
  onPlayClick: () => void;
}

export default function HomeScreen({ onPlayClick }: HomeScreenProps) {
  return (
    <GameBackground>
      <div className="flex flex-col items-center justify-center min-h-screen px-8">
        {/* Title */}
        <h1 className="text-6xl font-bold text-amber-900 mb-12 text-center" style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.3)' }}>
          PERKALIAN PECAHAN
        </h1>

        {/* Play Button */}
        <button
          onClick={onPlayClick}
          className="px-12 py-6 bg-amber-600 hover:bg-amber-700 text-white text-2xl font-bold rounded-lg border-4 border-black transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
          style={{
            textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
            boxShadow: '0px 6px 0px rgba(0,0,0,0.4), 0px 8px 12px rgba(0,0,0,0.3)',
          }}
        >
          LET'S PLAY
        </button>
      </div>
    </GameBackground>
  );
}
