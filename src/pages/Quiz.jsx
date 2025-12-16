import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./pages.css";

export default function Quiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  /* ================= LOAD QUIZ ================= */
  useEffect(() => {
    api.get(`/courses/quiz/${id}`)
      .then(res => setQuiz(res.data))
      .catch(err => console.error("QUIZ ERROR:", err));
  }, [id]);

  /* ================= SUBMIT QUIZ ================= */
  const submitQuiz = () => {
    let correctCount = 0;

    quiz.forEach((q, index) => {
      if (answers[index] === q.correct) {
        correctCount++;
      }
    });

    setScore(correctCount);
    
    // Mark course as quiz completed if perfect score
    if (correctCount === quiz.length) {
      localStorage.setItem(`quiz_completed_${id}`, 'true');
    }
  };

  const progress = (Object.keys(answers).length / quiz.length) * 100;
  const isComplete = Object.keys(answers).length === quiz.length;

  return (
    <div className="modern-quiz-page">
      {/* QUIZ HEADER */}
      <div className="quiz-header">
        <div className="header-content">
          <button 
            className="back-btn"
            onClick={() => navigate(`/courses/${id}/player`)}
          >
            ← Back to Lesson
          </button>
          <div className="quiz-info">
            <h1 className="quiz-title">🧠 Knowledge Check</h1>
            <p className="quiz-subtitle">Test your understanding of the concepts</p>
          </div>
        </div>
        
        {/* PROGRESS BAR */}
        <div className="quiz-progress">
          <div className="progress-info">
            <span>Progress: {Object.keys(answers).length} of {quiz.length} questions</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{width: `${progress}%`}}></div>
          </div>
        </div>
      </div>

      <div className="quiz-container">
        {quiz.length === 0 ? (
          <div className="quiz-loading">
            <div className="loading-spinner"></div>
            <p>Loading quiz questions...</p>
          </div>
        ) : (
          <div className="questions-section">
            {quiz.map((q, index) => (
              <div className={`modern-quiz-card ${answers[index] !== undefined ? 'answered' : ''}`} key={index}>
                <div className="question-header">
                  <span className="question-number">{index + 1}</span>
                  <h3 className="question-text">{q.question}</h3>
                </div>

                <div className="options-grid">
                  {q.options.map((opt, optIndex) => (
                    <label 
                      key={optIndex} 
                      className={`modern-option ${answers[index] === optIndex ? 'selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name={`question-${index}`}
                        checked={answers[index] === optIndex}
                        onChange={() =>
                          setAnswers(prev => ({
                            ...prev,
                            [index]: optIndex
                          }))
                        }
                      />
                      <div className="option-content">
                        <span className="option-letter">{String.fromCharCode(65 + optIndex)}</span>
                        <span className="option-text">{opt}</span>
                      </div>
                      <div className="option-check">✓</div>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* QUIZ ACTIONS */}
        {score === null && quiz.length > 0 && (
          <div className="quiz-actions">
            <div className="action-info">
              <p className="completion-text">
                {isComplete ? 
                  '✅ All questions answered! Ready to submit.' : 
                  `📝 Please answer all ${quiz.length} questions to continue.`
                }
              </p>
            </div>
            <button
              className={`submit-quiz-btn ${isComplete ? 'ready' : 'disabled'}`}
              onClick={submitQuiz}
              disabled={!isComplete}
            >
              <span className="btn-icon">🚀</span>
              <span>Submit Quiz</span>
            </button>
          </div>
        )}

        {/* QUIZ RESULTS */}
        {score !== null && (
          <div className="quiz-results">
            <div className="results-card">
              <div className="results-header">
                <div className="score-circle">
                  <div className="score-number">{score}</div>
                  <div className="score-total">/ {quiz.length}</div>
                </div>
                <div className="results-info">
                  <h2 className="results-title">
                    {score === quiz.length ? '🎉 Perfect Score!' : '💪 Keep Learning!'}
                  </h2>
                  <p className="results-subtitle">
                    You scored {Math.round((score / quiz.length) * 100)}% on this quiz
                  </p>
                </div>
              </div>

              <div className="results-actions">
                {score === quiz.length ? (
                  <>
                    <button
                      className="certificate-btn"
                      onClick={() =>
                        navigate(
                          `/certificate/${localStorage.getItem("userName")}/${id}`
                        )
                      }
                    >
                      <span className="btn-icon">🏆</span>
                      <span>Claim Certificate</span>
                    </button>
                    <p className="success-message">
                      ✨ Congratulations! You've mastered this topic.
                    </p>
                  </>
                ) : (
                  <>
                    <button 
                      className="retry-btn"
                      onClick={() => {
                        setScore(null);
                        setAnswers({});
                      }}
                    >
                      <span className="btn-icon">🔄</span>
                      <span>Try Again</span>
                    </button>
                    <p className="retry-message">
                      📚 Review the lesson and try again to earn your certificate.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
