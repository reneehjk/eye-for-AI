import { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { questions } from '../data/questions';
import Logo from '../components/Logo';
import ProgressStepper from '../components/ProgressStepper';
import OptionCard from '../components/OptionCard';
import ConfirmButton from '../components/ConfirmButton';
import FeedbackScreen from '../components/FeedbackScreen';
import styles from './GamePage.module.css';

export default function GamePage() {
  const { questionId } = useParams();
  const navigate = useNavigate();
  const { recordAnswer } = useGame();
  const [selectedId, setSelectedId] = useState(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const videoRefs = useRef({});

  const step = parseInt(questionId, 10);
  const question = questions.find((q) => q.id === step);
  const isVideoQuestion = question?.type === 'video-choice';

  const handleVideoEnd = useCallback(() => {
    Object.values(videoRefs.current).forEach((v) => {
      if (v) {
        v.currentTime = 0;
        v.play().catch(() => {});
      }
    });
  }, []);

  useEffect(() => {
    if (!isVideoQuestion) return;
    videoRefs.current = {};
  }, [questionId, isVideoQuestion]);

  useEffect(() => {
    if (!isVideoQuestion || showFeedback) return;
    const t = setTimeout(() => {
      Object.values(videoRefs.current).forEach((v) => {
        if (v) v.play().catch(() => {});
      });
    }, 300);
    return () => clearTimeout(t);
  }, [questionId, isVideoQuestion, showFeedback]);

  useEffect(() => {
    setSelectedId(null);
    setElapsedMs(0);
    setShowFeedback(false);
  }, [questionId]);

  useEffect(() => {
    if (!question || showFeedback) return;
    const start = Date.now();
    const t = setInterval(() => {
      setElapsedMs(Date.now() - start);
    }, 100);
    return () => clearInterval(t);
  }, [question, showFeedback]);

  if (!question) {
    navigate('/');
    return null;
  }

  const handleConfirm = () => {
    if (selectedId == null) return;
    recordAnswer(question.id, selectedId, question.correctAnswer, elapsedMs);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (step < 5) {
      navigate(`/game/${step + 1}`);
    } else {
      navigate('/enter-name');
    }
  };

  const isCorrect = selectedId === question.correctAnswer;
  const timeDisplay = elapsedMs < 1000 ? `${(elapsedMs / 1000).toFixed(1)} s` : `${(elapsedMs / 1000).toFixed(1)} s`;

  return (
    <div className={styles.appLayout}>
      <Logo />

      <div className={`${styles.cardStage} ${styles.cardStageLight}`}>
        <div className={styles.inner}>
          <ProgressStepper currentStep={step} totalSteps={5} />
          <div className={styles.mainContent}>
          {showFeedback ? (
            <FeedbackScreen correct={isCorrect} onNext={handleNext} question={question} />
          ) : (
            <>
              <div className={styles.questionRow}>
                <h2 className={styles.questionText}>{question.text}</h2>
                <span className={styles.timer}>
                  <span className={styles.clockIcon} aria-hidden>⏱</span> {timeDisplay}
                </span>
              </div>

              <div className={styles.options}>
                {question.options.map((opt) => (
                  <OptionCard
                    key={opt.id}
                    option={opt}
                    selected={selectedId === opt.id}
                    onSelect={setSelectedId}
                    aspect={question.aspect || 'portrait'}
                    videoRef={isVideoQuestion ? (el) => { videoRefs.current[opt.id] = el; } : undefined}
                    onVideoEnd={isVideoQuestion ? handleVideoEnd : undefined}
                  />
                ))}
              </div>

              <div className={styles.confirmWrap}>
                <ConfirmButton
                  active={selectedId != null}
                  label="Confirm"
                  onClick={handleConfirm}
                />
              </div>
            </>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
