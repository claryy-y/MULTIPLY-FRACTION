import GameBackground from './GameBackground';

interface SimplificationScreenProps {
  selectedAnswer: string | null;
  onSelectAnswer: (answer: string) => void;
  onNext: () => void;
}

export default function SimplificationScreen({ 
  selectedAnswer, 
  onSelectAnswer, 
  onNext 
}: SimplificationScreenProps) {
  const getButtonColor = (answerValue: string) => {
    if (!selectedAnswer) return 'bg-amber-600 hover:bg-amber-700';
    
    if (answerValue === 'yes') {
      return 'bg-green-500 hover:bg-green-600';
    }
    
    if (selectedAnswer === answerValue) {
      return 'bg-red-500 hover:bg-red-600';
    }
    
    return 'bg-amber-600 hover:bg-amber-700';
  };

  return (
    <GameBackground>
      <div className="flex flex-col items-center justify-center min-h-screen px-8 py-12">
        {/* Question Marks */}
        <div className="text-6xl mb-8 flex gap-4 justify-center">
          ❓ ❓ ❓
        </div>

        {/* Question Box */}
        <div className="w-full max-w-2xl bg-amber-600 border-4 border-black p-8 rounded-lg mb-12 shadow-lg">
          <p className="text-white text-2xl font-bold text-center leading-relaxed">
            APAKAH HASIL PECAHAN<br />
            TERSEBUT DAPAT<br />
            DISEDERHANAKAN?
          </p>
        </div>

        {/* Button Container */}
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center mb-12">
          {/* Yes Button */}
          <button
            onClick={() => onSelectAnswer('yes')}
            disabled={selectedAnswer !== null}
            className={`w-48 px-8 py-6 ${getButtonColor('yes')} text-white text-3xl font-bold rounded-lg border-4 border-black transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg disabled:opacity-100`}
            style={{
              textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
              boxShadow: '0px 6px 0px rgba(0,0,0,0.4), 0px 8px 12px rgba(0,0,0,0.3)',
            }}
          >
            YA
          </button>

          {/* No Button */}
          <button
            onClick={() => onSelectAnswer('no')}
            disabled={selectedAnswer !== null}
            className={`w-48 px-8 py-6 ${getButtonColor('no')} text-white text-3xl font-bold rounded-lg border-4 border-black transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg disabled:opacity-100`}
            style={{
              textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
              boxShadow: '0px 6px 0px rgba(0,0,0,0.4), 0px 8px 12px rgba(0,0,0,0.3)',
            }}
          >
            TIDAK
          </button>
        </div>

        {/* Next Button */}
        {selectedAnswer && (
          <div className="flex justify-center w-full max-w-2xl">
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
        )}
      </div>
    </GameBackground>
  );
}
