import GameBackground from './GameBackground';

interface AnswerQuestionScreenProps {
  onNext: () => void;
}

export default function AnswerQuestionScreen({ onNext }: AnswerQuestionScreenProps) {
  return (
    <GameBackground>
      <div className="flex flex-col items-center justify-center min-h-screen px-8 py-12">
        {/* Title */}
        <h1 className="text-4xl font-bold text-amber-900 mb-12 text-center" style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.3)' }}>
          ANSWER THE QUESTION
        </h1>

        {/* Question Box */}
        <div className="w-full max-w-2xl bg-amber-600 border-4 border-black p-8 rounded-lg mb-12 shadow-lg">
          <p className="text-white text-lg md:text-xl font-bold text-center leading-relaxed">
            UNTUK MEMBUAT 1 KUE DIBUTUHKAN ½ KG TEPUNG.
            <br />
            JIKA MEMBUAT ¾ RESEP, BERAPA TEPUNG YANG DIBUTUHKAN?
          </p>
        </div>

        {/* Next Button */}
        <div className="flex justify-end w-full max-w-2xl">
          <button
            onClick={onNext}
            className="px-12 py-4 bg-green-500 hover:bg-green-600 text-white text-lg font-bold rounded-lg border-3 border-black transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
            style={{
              textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
              boxShadow: '0px 4px 0px rgba(0,0,0,0.4)',
            }}
          >
            NEXT
          </button>
        </div>
      </div>
    </GameBackground>
  );
}
