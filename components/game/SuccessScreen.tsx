import GameBackground from './GameBackground';

interface SuccessScreenProps {
  onBackHome: () => void;
}

export default function SuccessScreen({ onBackHome }: SuccessScreenProps) {
  return (
    <GameBackground>
      <div className="flex flex-col items-center justify-center min-h-screen px-8 py-12">
        {/* Title */}
        <h1 className="text-5xl font-bold text-amber-900 mb-12 text-center" style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.3)' }}>
          YEY KAMU BENAR!
        </h1>

        {/* Answer Box */}
        <div className="w-full max-w-2xl bg-amber-600 border-4 border-black p-12 rounded-lg mb-12 shadow-lg">
          <p className="text-white text-5xl font-bold text-center">
            1/6
          </p>
        </div>

        {/* Celebration Emojis */}
        <div className="text-5xl mb-12 flex gap-4 justify-center">
          🎉 🎊 🎉
        </div>

        {/* Back to Home Button */}
        <button
          onClick={onBackHome}
          className="px-12 py-6 bg-purple-500 hover:bg-purple-600 text-white text-2xl font-bold rounded-lg border-4 border-black transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
          style={{
            textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
            boxShadow: '0px 6px 0px rgba(0,0,0,0.4), 0px 8px 12px rgba(0,0,0,0.3)',
          }}
        >
          BACK TO HOME
        </button>
      </div>
    </GameBackground>
  );
}
