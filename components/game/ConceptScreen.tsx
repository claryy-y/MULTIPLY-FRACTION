import GameBackground from './GameBackground';

interface ConceptScreenProps {
  slideNumber: number;
  onNext: () => void;
  onPrev: () => void;
  onBackHome: () => void;
}

const CONCEPT_SLIDES = [
  {
    title: 'KONSEP PERKALIAN PECAHAN',
    content: (
      <div className="text-center space-y-8">
        <div className="text-4xl font-bold text-white">a/b × a/b</div>
        <div className="text-2xl font-bold text-white">
          <div className="mb-4">a × a</div>
          <div>b × b</div>
        </div>
      </div>
    ),
  },
  {
    title: 'PENJELASAN',
    content: (
      <div className="text-center space-y-6">
        <div className="text-3xl font-bold text-white">½ × ¾</div>
        <div className="space-y-4">
          <div className="text-2xl font-bold text-white">1 × 3 = 3</div>
          <div className="text-2xl font-bold text-white">2 × 4 = 8</div>
          <div className="text-3xl font-bold text-yellow-300 mt-6">HASIL = 3/8</div>
        </div>
      </div>
    ),
  },
  {
    title: 'CATATAN PENTING',
    content: (
      <div className="text-center">
        <p className="text-xl font-bold text-white leading-relaxed">
          Pembilang dikalikan dengan pembilang<br/>
          dan<br/>
          Penyebut dikalikan dengan penyebut
        </p>
      </div>
    ),
  },
  {
    title: 'CONTOH LAINNYA',
    content: (
      <div className="text-center space-y-6">
        <div className="text-3xl font-bold text-white">2/5 × 3/7</div>
        <div className="space-y-4">
          <div className="text-2xl font-bold text-white">2 × 3 = 6</div>
          <div className="text-2xl font-bold text-white">5 × 7 = 35</div>
          <div className="text-3xl font-bold text-yellow-300 mt-6">HASIL = 6/35</div>
        </div>
      </div>
    ),
  },
  {
    title: 'KAMU SIAP!',
    content: (
      <div className="text-center">
        <p className="text-3xl font-bold text-yellow-300">
          Sekarang kamu sudah memahami<br/>
          Perkalian Pecahan!<br/>
          <br/>
          🎉 Selamat! 🎉
        </p>
      </div>
    ),
  },
];

export default function ConceptScreen({ 
  slideNumber, 
  onNext, 
  onPrev, 
  onBackHome 
}: ConceptScreenProps) {
  const currentSlide = CONCEPT_SLIDES[slideNumber];

  return (
    <GameBackground>
      <div className="flex flex-col items-center justify-center min-h-screen px-8 py-12">
        {/* Slide Number */}
        <div className="text-right w-full mb-8">
          <p className="text-slate-900 font-bold text-lg">
            Slide {slideNumber + 1} / {CONCEPT_SLIDES.length}
          </p>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold text-amber-900 mb-12 text-center" style={{ textShadow: '3px 3px 0px rgba(0,0,0,0.3)' }}>
          {currentSlide.title}
        </h1>

        {/* Content Box */}
        <div className="w-full max-w-2xl bg-amber-600 border-4 border-black p-8 rounded-lg mb-12 shadow-lg min-h-64 flex items-center justify-center">
          {currentSlide.content}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-6 justify-between w-full max-w-2xl">
          <button
            onClick={onPrev}
            disabled={slideNumber === 0}
            className="px-8 py-4 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white text-lg font-bold rounded-lg border-3 border-black transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
            style={{
              textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
              boxShadow: '0px 4px 0px rgba(0,0,0,0.4)',
            }}
          >
            PREV
          </button>

          <button
            onClick={onNext}
            className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white text-lg font-bold rounded-lg border-3 border-black transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
            style={{
              textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
              boxShadow: '0px 4px 0px rgba(0,0,0,0.4)',
            }}
          >
            {slideNumber === CONCEPT_SLIDES.length - 1 ? 'SELESAI' : 'NEXT'}
          </button>
        </div>

        {/* Back to Home Button */}
        {slideNumber === CONCEPT_SLIDES.length - 1 && (
          <button
            onClick={onBackHome}
            className="mt-8 px-8 py-4 bg-purple-500 hover:bg-purple-600 text-white text-lg font-bold rounded-lg border-3 border-black transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg"
            style={{
              textShadow: '2px 2px 0px rgba(0,0,0,0.5)',
              boxShadow: '0px 4px 0px rgba(0,0,0,0.4)',
            }}
          >
            BACK TO HOME
          </button>
        )}
      </div>
    </GameBackground>
  );
}
