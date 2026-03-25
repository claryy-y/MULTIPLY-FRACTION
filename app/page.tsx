'use client';

import { useState } from 'react';
import HomeScreen from '@/components/game/HomeScreen';
import HowToPlayScreen from '@/components/game/HowToPlayScreen';
import AnswerQuestionScreen from '@/components/game/AnswerQuestionScreen';
import MultipleChoiceScreen from '@/components/game/MultipleChoiceScreen';
import ConceptScreen from '@/components/game/ConceptScreen';
import PracticeStartScreen from '@/components/game/PracticeStartScreen';
import PracticeQuestionScreen from '@/components/game/PracticeQuestionScreen';
import SimplificationScreen from '@/components/game/SimplificationScreen';
import SuccessScreen from '@/components/game/SuccessScreen';

type GameScreen = 
  | 'home'
  | 'how-to-play'
  | 'answer-question'
  | 'multiple-choice'
  | 'concept'
  | 'practice-start'
  | 'practice-question'
  | 'simplification'
  | 'success';

export default function Page() {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('home');
  const [selectedMultipleChoice, setSelectedMultipleChoice] = useState<string | null>(null);
  const [selectedPracticeAnswer, setSelectedPracticeAnswer] = useState<string | null>(null);
  const [selectedSimplification, setSelectedSimplification] = useState<string | null>(null);
  const [slideNumber, setSlideNumber] = useState<number>(0);

  const handleNavigate = (screen: GameScreen) => {
    setCurrentScreen(screen);
    // Reset state ketika pindah screen
    setSelectedMultipleChoice(null);
    setSelectedPracticeAnswer(null);
    setSelectedSimplification(null);
    setSlideNumber(0);
  };

  const handleGoHome = () => {
    handleNavigate('home');
  };

  const handleMultipleChoiceAnswer = (answer: string) => {
    setSelectedMultipleChoice(answer);
  };

  const handlePracticeAnswer = (answer: string) => {
    setSelectedPracticeAnswer(answer);
  };

  const handleSimplificationAnswer = (answer: string) => {
    setSelectedSimplification(answer);
  };

  const handleNextConcept = () => {
    if (slideNumber < 4) {
      setSlideNumber(slideNumber + 1);
    } else {
      handleNavigate('how-to-play');
    }
  };

  const handlePrevConcept = () => {
    if (slideNumber > 0) {
      setSlideNumber(slideNumber - 1);
    }
  };

  return (
    <main className="w-full min-h-screen bg-gradient-to-b from-cyan-200 via-cyan-100 to-sky-100 overflow-hidden">
      {currentScreen === 'home' && (
        <HomeScreen onPlayClick={() => handleNavigate('how-to-play')} />
      )}
      
      {currentScreen === 'how-to-play' && (
        <HowToPlayScreen 
          onAnswerQuestion={() => handleNavigate('answer-question')}
          onLetsTry={() => handleNavigate('practice-start')}
        />
      )}
      
      {currentScreen === 'answer-question' && (
        <AnswerQuestionScreen 
          onNext={() => handleNavigate('multiple-choice')}
        />
      )}
      
      {currentScreen === 'multiple-choice' && (
        <MultipleChoiceScreen 
          selectedAnswer={selectedMultipleChoice}
          onSelectAnswer={handleMultipleChoiceAnswer}
          onNext={() => handleNavigate('concept')}
        />
      )}
      
      {currentScreen === 'concept' && (
        <ConceptScreen 
          slideNumber={slideNumber}
          onNext={handleNextConcept}
          onPrev={handlePrevConcept}
          onBackHome={handleGoHome}
        />
      )}
      
      {currentScreen === 'practice-start' && (
        <PracticeStartScreen 
          onStart={() => handleNavigate('practice-question')}
        />
      )}
      
      {currentScreen === 'practice-question' && (
        <PracticeQuestionScreen 
          selectedAnswer={selectedPracticeAnswer}
          onSelectAnswer={handlePracticeAnswer}
          onNext={() => handleNavigate('simplification')}
        />
      )}
      
      {currentScreen === 'simplification' && (
        <SimplificationScreen 
          selectedAnswer={selectedSimplification}
          onSelectAnswer={handleSimplificationAnswer}
          onNext={() => {
            if (selectedSimplification === 'yes') {
              handleNavigate('success');
            }
          }}
        />
      )}
      
      {currentScreen === 'success' && (
        <SuccessScreen 
          onBackHome={handleGoHome}
        />
      )}
    </main>
  );
}
