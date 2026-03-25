import GameBackground from './GameBackground';

interface HowToPlayScreenProps {
  onAnswerQuestion: () => void;
  onLetsTry: () => void;
}

export default function HowToPlayScreen({ onAnswerQuestion, onLetsTry }: HowToPlayScreenProps) {
  return (
    <GameBackground>
      <div className="flex flex-col items-center justify-center min-h-screen px-8 py-12">
        {/* Title */}
        <h1 className="text-5xl font-bold text-amber-900 mb-8 text-center" style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.3)' }}>
          HOW TO PLAY
        </h1>

        {/* Description */}
        <p className="text-2xl font-bold text-slate-900 mb-12 text-center">
          THERE ARE 2 DIFFERENT TYPES OF GAMES!
        </p>

        {/* Button Container */}
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
          {/* Answer the Question Button */}
          <button
            onClick={onAnswerQuestion}
            className="w-64 px-8 py-6 bg-amber-600 hover:bg-amber-700 text-white text-xl font-bold rounded-lg border-4 border-black transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
            style={{
              textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
              boxShadow: '0px 6px 0px rgba(0,0,0,0.4), 0px 8px 12px rgba(0,0,0,0.3)',
            }}
          >
            ANSWER THE<br />QUESTION
          </button>

          {/* Let's Try Button */}
          <button
            onClick={onLetsTry}
            className="w-64 px-8 py-6 bg-amber-600 hover:bg-amber-700 text-white text-2xl font-bold rounded-lg border-4 border-black transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
            style={{
              textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
              boxShadow: '0px 6px 0px rgba(0,0,0,0.4), 0px 8px 12px rgba(0,0,0,0.3)',
            }}
          >
            LET'S TRY
          </button>
        </div>
      </div>
    </GameBackground>
  );
}
