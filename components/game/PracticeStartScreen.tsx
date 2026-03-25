import GameBackground from './GameBackground';

interface PracticeStartScreenProps {
  onStart: () => void;
}

export default function PracticeStartScreen({ onStart }: PracticeStartScreenProps) {
  return (
    <GameBackground>
      <div className="flex flex-col items-center justify-center min-h-screen px-8">
        {/* Title */}
        <h1 className="text-5xl font-bold text-amber-900 mb-12 text-center" style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.3)' }}>
          LET'S TRY!
        </h1>

        {/* Start Button */}
        <button
          onClick={onStart}
          className="w-96 px-12 py-10 bg-amber-600 hover:bg-amber-700 text-white text-3xl font-bold rounded-lg border-4 border-black transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg text-center"
          style={{
            textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
            boxShadow: '0px 6px 0px rgba(0,0,0,0.4), 0px 8px 12px rgba(0,0,0,0.3)',
          }}
        >
          KLIK AKU<br />UNTUK MEMULAI
        </button>
      </div>
    </GameBackground>
  );
}
