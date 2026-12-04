import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import WelcomeScreen from './components/WelcomeScreen';
import QuizCard from './components/QuizCard';
import ExplanationModal from './components/ExplanationModal';
import ResultsScreen from './components/ResultsScreen';
import Certificate from './components/Certificate';
import EmergencyDrawer from './components/EmergencyDrawer';
import LeaderboardModal from './components/LeaderboardModal';

import { quizQuestions as allQuestions, EASY_PER_QUIZ, HARD_PER_QUIZ } from './data/quizQuestions';
import { translations } from './data/translations';
import { sound } from './utils/sound';
import { 
  getLeaderboard, 
  saveScoreToLeaderboard, 
  submitScoreOnline,
  fetchOnlineLeaderboard,
  isOnlineLeaderboard,
  getSavedPreferences, 
  savePreferences 
} from './utils/storage';

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Builds a fresh quiz for every player / attempt:
//  - questions 1-10: 10 random questions from the easy (slide based) pool
//  - questions 11-18: 8 random questions from the hard (beyond the slides) pool
// Questions are picked and ordered at random, and answer options are shuffled too.
function buildQuiz() {
  const easy = shuffle(allQuestions.filter((q) => q.tier === 'easy')).slice(0, EASY_PER_QUIZ);
  const hard = shuffle(allQuestions.filter((q) => q.tier === 'hard')).slice(0, HARD_PER_QUIZ);
  return [...easy, ...hard].map((q) => ({ ...q, options: shuffle(q.options) }));
}

export default function App() {
  const initialPrefs = getSavedPreferences();

  // App UI State
  const [lang, setLang] = useState(initialPrefs.lang || 'ms');
  const [soundEnabled, setSoundEnabled] = useState(initialPrefs.soundEnabled !== false);
  const [playerName, setPlayerName] = useState(initialPrefs.lastPlayerName || '');
  const [playMode, setPlayMode] = useState('individual');

  // Screen routing: 'welcome' | 'quiz' | 'results'
  const [currentScreen, setCurrentScreen] = useState('welcome');

  // Quiz Engine State
  const [quizQuestions, setQuizQuestions] = useState(() => buildQuiz());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [answersLog, setAnswersLog] = useState({});
  const [pendingAnswer, setPendingAnswer] = useState(null);
  const startTimeRef = useRef(Date.now());

  // Modals
  const [isExplanationOpen, setIsExplanationOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const [isEmergencyOpen, setIsEmergencyOpen] = useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);
  const [leaderboardRecords, setLeaderboardRecords] = useState([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(isOnlineLeaderboard());
  // A retake in the same session is practice only: it is not saved to any leaderboard.
  const [isPractice, setIsPractice] = useState(false);

  // Load translations based on lang
  const t = translations[lang] || translations.ms;

  useEffect(() => {
    sound.setMuted(!soundEnabled);
    savePreferences({ lang, soundEnabled, lastPlayerName: playerName });
  }, [lang, soundEnabled, playerName]);

  // With the shared leaderboard configured, show a loading state and then ONLY the shared
  // scores (no flash of this phone's old local records). If it cannot be reached
  // (no internet), fall back to this phone's own records.
  const refreshLeaderboard = async () => {
    if (!isOnlineLeaderboard()) {
      setLeaderboardRecords(getLeaderboard());
      return;
    }
    setLeaderboardLoading(true);
    const online = await fetchOnlineLeaderboard();
    setLeaderboardRecords(online ?? getLeaderboard());
    setLeaderboardLoading(false);
  };

  useEffect(() => {
    refreshLeaderboard();
  }, []);

  useEffect(() => {
    if (isLeaderboardOpen) refreshLeaderboard();
  }, [isLeaderboardOpen]);

  const handleToggleLang = () => {
    const nextLang = lang === 'ms' ? 'en' : 'ms';
    setLang(nextLang);
  };

  const handleToggleSound = () => {
    const nextSound = !soundEnabled;
    setSoundEnabled(nextSound);
    sound.setMuted(!nextSound);
  };

  const handleStartQuiz = (name, mode) => {
    setPlayerName(name);
    setPlayMode(mode);
    setIsPractice(false);
    setQuizQuestions(buildQuiz());
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setAnswersLog({});
    setPendingAnswer(null);
    startTimeRef.current = Date.now();
    setCurrentScreen('quiz');
    sound.playClick();
  };

  // selectedOptionId is null when the 15-second timer ran out with nothing selected.
  const handleConfirmAnswer = (selectedOptionId, timedOut = false) => {
    const currentQ = quizQuestions[currentIndex];
    const chosenOpt = selectedOptionId
      ? currentQ.options.find(opt => opt.id === selectedOptionId)
      : null;
    const isCorrect = chosenOpt ? chosenOpt.isCorrect : false;

    if (isCorrect) {
      sound.playCorrect();
      setScore(prev => prev + 1);
      setStreak(prev => prev + 1);
    } else {
      sound.playWrong();
      setStreak(0);
    }

    setAnswersLog(prev => ({
      ...prev,
      [currentQ.id]: {
        selectedOptionId,
        isCorrect
      }
    }));

    setPendingAnswer({
      question: currentQ,
      selectedOptionId,
      isCorrect,
      timedOut
    });
    setIsExplanationOpen(true);
  };

  const handleContinueNext = () => {
    setIsExplanationOpen(false);
    if (currentIndex + 1 < quizQuestions.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      // Finished all questions!
      if (!isPractice) {
        const finished = {
          name: playerName,
          mode: playMode,
          score,
          total: quizQuestions.length,
          timeSec: Math.round((Date.now() - startTimeRef.current) / 1000)
        };
        saveScoreToLeaderboard(finished);
        submitScoreOnline(finished).then(refreshLeaderboard);
        refreshLeaderboard();
      }
      setCurrentScreen('results');
    }
  };

  const handleRetakeQuiz = () => {
    setIsPractice(true);
    setQuizQuestions(buildQuiz());
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setAnswersLog({});
    setPendingAnswer(null);
    startTimeRef.current = Date.now();
    setCurrentScreen('quiz');
    sound.playClick();
  };

  return (
    <div className="min-h-screen flex flex-col hero-pattern text-slate-800">
      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenEmergency={() => setIsEmergencyOpen(true)}
        onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
        hideEmergency={currentScreen === 'quiz'}
        t={t}
      />

      <main className="flex-1 flex flex-col justify-center">
        {currentScreen === 'welcome' && (
          <WelcomeScreen
            onStart={handleStartQuiz}
            playerName={playerName}
            setPlayerName={setPlayerName}
            t={t}
            lang={lang}
            onOpenLeaderboard={() => setIsLeaderboardOpen(true)}
            onOpenEmergency={() => setIsEmergencyOpen(true)}
          />
        )}

        {currentScreen === 'quiz' && (
          <QuizCard
            key={currentIndex}
            question={quizQuestions[currentIndex]}
            currentIndex={currentIndex}
            totalQuestions={quizQuestions.length}
            currentScore={score}
            onConfirmAnswer={handleConfirmAnswer}
            t={t}
            lang={lang}
            onOptionClickSound={() => sound.playClick()}
          />
        )}

        {currentScreen === 'results' && (
          <ResultsScreen
            score={score}
            total={quizQuestions.length}
            answersLog={answersLog}
            questions={quizQuestions}
            playerName={playerName}
            playMode={playMode}
            isPractice={isPractice}
            onRetake={handleRetakeQuiz}
            onOpenCertificate={() => setIsCertificateOpen(true)}
            onOpenEmergency={() => setIsEmergencyOpen(true)}
            t={t}
            lang={lang}
            sound={sound}
          />
        )}
      </main>

      {/* Explanation Modal */}
      <ExplanationModal
        isOpen={isExplanationOpen}
        isCorrect={pendingAnswer?.isCorrect}
        question={pendingAnswer?.question}
        selectedOptionId={pendingAnswer?.selectedOptionId}
        timedOut={pendingAnswer?.timedOut}
        onContinue={handleContinueNext}
        isLastQuestion={currentIndex === quizQuestions.length - 1}
        t={t}
        lang={lang}
      />

      {/* Certificate Modal */}
      <Certificate
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        playerName={playerName}
        playMode={playMode}
        score={score}
        total={quizQuestions.length}
        t={t}
        lang={lang}
      />

      {/* Emergency Drawer */}
      <EmergencyDrawer
        isOpen={isEmergencyOpen}
        onClose={() => setIsEmergencyOpen(false)}
        t={t}
        lang={lang}
      />

      {/* Leaderboard Modal */}
      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        records={leaderboardRecords}
        onRefresh={refreshLeaderboard}
        canClear={!isOnlineLeaderboard()}
        loading={leaderboardLoading}
        t={t}
        lang={lang}
      />

    </div>
  );
}
