import GameBackground from './GameBackground';

interface MultipleChoiceScreenProps {
  selectedAnswer: string | null;
  onSelectAnswer: (answer: string) => void;
  onNext: () => void;
}

const CORRECT_ANSWER = 'PERKALIAN';
const OPTIONS = [
  { id: 'pengurangan', label: 'PENGURANGAN' },
  { id: 'perkalian', label: 'PERKALIAN' },
  { id: 'pembagian', label: 'PEMBAGIAN' },
  { id: 'penjumlahan', label: 'PENJUMLAHAN' },
];

export default function MultipleChoiceScreen({ 
  selectedAnswer, 
  onSelectAnswer, 
  onNext 
}: MultipleChoiceScreenProps) {
  const getButtonColor = (optionLabel: string) => {
    if (!selectedAnswer) return 'bg-amber-600 hover:bg-amber-700';
    
    if (optionLabel === CORRECT_ANSWER) {
      return 'bg-green-500 hover:bg-green-600';
    }
    
    if (selectedAnswer === optionLabel) {
      return 'bg-red-500 hover:bg-red-600';
    }
    
    return 'bg-amber-600 hover:bg-amber-700';
  };

  return (
    <GameBackground>
      <div className="flex flex-col items-center justify-center min-h-screen px-8 py-12">
        {/* Title */}
        <h1 className="text-4xl font-bold text-amber-900 mb-12 text-center" style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.3)' }}>
          MULTIPLE CHOICE
        </h1>

        {/* Question Box */}
        <div className="w-full max-w-2xl bg-amber-600 border-4 border-black p-8 rounded-lg mb-12 shadow-lg">
          <p className="text-white text-2xl font-bold text-center">
            OPERASI APA YANG DIGUNAKAN?
          </p>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mb-12">
          {OPTIONS.map((option) => (
            <button
              key={option.id}
              onClick={() => onSelectAnswer(option.label)}
              disabled={selectedAnswer !== null}
              className={`px-8 py-6 ${getButtonColor(option.label)} text-white text-xl font-bold rounded-lg border-4 border-black transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg disabled:opacity-100`}
              style={{
                textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
                boxShadow: '0px 6px 0px rgba(0,0,0,0.4), 0px 8px 12px rgba(0,0,0,0.3)',
              }}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Next Button */}
        {selectedAnswer && (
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
        )}
      </div>
    </GameBackground>
  );
}
