import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./pages.css";

export default function CoursePlayer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [watched, setWatched] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [notes, setNotes] = useState("");
  const [currentLesson, setCurrentLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [videoProgress, setVideoProgress] = useState(0);
  
  // Course lessons with actual content
  const lessons = [
    { 
      id: 1, 
      title: "Introduction to React", 
      duration: "45 min", 
      videoUrl: "https://www.youtube.com/embed/bMknfKXIFA8",
      topics: ["What is React?", "Setting up development environment", "Creating your first React app", "Understanding JSX basics"]
    },
    { 
      id: 2, 
      title: "Components & JSX", 
      duration: "60 min", 
      videoUrl: "https://www.youtube.com/embed/Ke90Tje7VS0",
      topics: ["Functional vs Class Components", "JSX syntax and rules", "Rendering elements", "Component composition"]
    },
    { 
      id: 3, 
      title: "Props & State Management", 
      duration: "75 min", 
      videoUrl: "https://www.youtube.com/embed/4UZrsTqkcW4",
      topics: ["Understanding Props", "State with useState Hook", "Event handling", "Conditional rendering"]
    },
    { 
      id: 4, 
      title: "Building a Todo App", 
      duration: "90 min", 
      videoUrl: "https://www.youtube.com/embed/w7ejDZ8SWv8",
      topics: ["Project setup", "Creating components", "Managing state", "Adding functionality", "Styling the app"]
    }
  ];

  useEffect(() => {
    // Load saved notes
    const savedNotes = localStorage.getItem(`notes_${id}_${currentLesson}`);
    if (savedNotes) {
      setNotes(savedNotes);
    } else {
      setNotes("");
    }
    
    // Load completed lessons
    const savedCompleted = localStorage.getItem(`completed_${id}`);
    if (savedCompleted) {
      setCompletedLessons(JSON.parse(savedCompleted));
    }
  }, [id, currentLesson]);

  const saveNotes = () => {
    localStorage.setItem(`notes_${id}_${currentLesson}`, notes);
    alert("✅ Notes saved successfully!");
  };

  const switchLesson = (lessonIndex) => {
    if (isLessonUnlocked(lessonIndex)) {
      setCurrentLesson(lessonIndex);
      setWatched(false);
      setVideoProgress(0);
      // Simulate video watching progress
      let progress = 0;
      const interval = setInterval(() => {
        progress += 20;
        setVideoProgress(progress);
        if (progress >= 100) {
          setWatched(true);
          markLessonComplete(lessonIndex);
          clearInterval(interval);
        }
      }, 1000);
    }
  };

  const isLessonUnlocked = (lessonIndex) => {
    if (lessonIndex === 0) return true;
    return completedLessons.includes(lessonIndex - 1);
  };
  
  const markLessonComplete = (lessonIndex) => {
    if (!completedLessons.includes(lessonIndex)) {
      const newCompleted = [...completedLessons, lessonIndex];
      setCompletedLessons(newCompleted);
      localStorage.setItem(`completed_${id}`, JSON.stringify(newCompleted));
    }
  };
  
  const getLessonStatus = (lessonIndex) => {
    if (completedLessons.includes(lessonIndex)) return 'completed';
    if (lessonIndex === currentLesson) return 'current';
    if (isLessonUnlocked(lessonIndex)) return 'available';
    return 'locked';
  };
  
  const getOverallProgress = () => {
    return Math.round((completedLessons.length / lessons.length) * 100);
  };

  const currentLessonData = lessons[currentLesson];

  return (
    <div className="modern-course-player">
      {/* PLAYER HEADER */}
      <div className="player-header">
        <div className="header-content">
          <button 
            className="back-btn"
            onClick={() => navigate(`/courses/${id}`)}
          >
            ← Back to Course
          </button>
          <div className="course-progress">
            <span className="progress-text">Lesson {currentLesson + 1} of {lessons.length} • {getOverallProgress()}% Complete</span>
            <div className="progress-bar-small">
              <div className="progress-fill-small" style={{width: `${getOverallProgress()}%`}}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="player-container">
        {/* VIDEO SECTION */}
        <div className="video-section">
          <div className="video-wrapper">
            <iframe
              className="course-video"
              src={currentLessonData.videoUrl}
              title="Course Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              onLoad={() => {
                let progress = 0;
                const interval = setInterval(() => {
                  progress += 20;
                  setVideoProgress(progress);
                  if (progress >= 100) {
                    setWatched(true);
                    markLessonComplete(currentLesson);
                    clearInterval(interval);
                  }
                }, 1000);
              }}
            ></iframe>
            
            {!watched && (
              <div className="video-overlay">
                <div className="watch-indicator">
                  <div className="indicator-icon">👁️</div>
                  <p>Watching lesson... {videoProgress}%</p>
                  <div className="video-progress-bar">
                    <div className="video-progress-fill" style={{width: `${videoProgress}%`}}></div>
                  </div>
                  <div className="loading-dots">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* VIDEO INFO */}
          <div className="video-info">
            <h1 className="video-title">{currentLessonData.title} - React Course</h1>
            <div className="video-meta">
              <span className="video-duration">🕰️ {currentLessonData.duration}</span>
              <span className="video-views">👥 1,234 views</span>
              <span className="video-rating">⭐ 4.8/5</span>
            </div>
            <p className="video-description">
              {currentLesson === 0 && "Learn the fundamentals of React including setup, JSX, and basic concepts."}
              {currentLesson === 1 && "Deep dive into React components, JSX syntax, and component composition."}
              {currentLesson === 2 && "Master props and state management in React applications."}
              {currentLesson === 3 && "Build a complete project using all the concepts you've learned."}
            </p>
          </div>

          {/* LESSON ACTIONS */}
          <div className="lesson-actions">
            <button 
              className="action-btn secondary"
              onClick={() => setShowNotes(!showNotes)}
            >
              📝 {showNotes ? 'Hide Notes' : 'Take Notes'}
            </button>

            <button 
              className={`action-btn primary ${!watched ? 'disabled' : ''}`}
              disabled={!watched}
              onClick={() => {
                if (currentLesson === lessons.length - 1) {
                  navigate(`/courses/${id}/quiz`);
                } else {
                  const nextLesson = currentLesson + 1;
                  if (isLessonUnlocked(nextLesson)) {
                    switchLesson(nextLesson);
                  }
                }
              }}
            >
              {!watched ? '🔒 Complete Lesson' : 
               currentLesson === lessons.length - 1 ? '🧠 Take Final Quiz' : 
               '▶️ Next Lesson'}
            </button>
          </div>

          {/* NOTES SECTION */}
          {showNotes && (
            <div className="notes-section">
              <div className="notes-header">
                <h3>📝 My Notes - {currentLessonData.title}</h3>
                <button className="save-notes-btn" onClick={saveNotes}>
                  💾 Save Notes
                </button>
              </div>
              <textarea
                className="notes-textarea"
                placeholder="Write your notes here..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={8}
              />
            </div>
          )}
        </div>

        {/* SIDEBAR */}
        <div className="player-sidebar">
          {/* COURSE OUTLINE */}
          <div className="sidebar-section">
            <h3 className="sidebar-title">📚 Course Outline</h3>
            <div className="lesson-list">
              {lessons.map((lesson, index) => (
                <div 
                  key={lesson.id}
                  className={`lesson-item ${
                    index === currentLesson ? 'active' : ''
                  } ${
                    isLessonUnlocked(index) ? 'unlocked' : 'locked'
                  }`}
                  onClick={() => switchLesson(index)}
                  style={{ cursor: isLessonUnlocked(index) ? 'pointer' : 'not-allowed' }}
                >
                  <div className={`lesson-status ${getLessonStatus(index)}`}>
                    {getLessonStatus(index) === 'completed' ? '✓' : 
                     getLessonStatus(index) === 'current' ? '▶️' :
                     isLessonUnlocked(index) ? (index + 1) : '🔒'}
                  </div>
                  <div className="lesson-content">
                    <h4>{index + 1}. {lesson.title}</h4>
                    <span className="lesson-time">{lesson.duration}</span>
                    
                    {/* Show topics for current lesson */}
                    {index === currentLesson && (
                      <div className="lesson-topics">
                        <span className="topics-label">Topics covered:</span>
                        <ul className="topics-list">
                          {lesson.topics.map((topic, topicIndex) => (
                            <li key={topicIndex} className="topic-item">
                              <span className="topic-bullet">•</span>
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {getLessonStatus(index) === 'completed' && (
                      <span className="completion-badge">✓ Completed</span>
                    )}
                    {index === currentLesson && !watched && (
                      <span className="watching-badge">👁️ Watching... {videoProgress}%</span>
                    )}
                  </div>
                  {index === currentLesson && (
                    <div className="current-indicator">
                      {watched ? '✓' : '👁️'}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* QUICK STATS */}
          <div className="sidebar-section">
            <h3 className="sidebar-title">📊 Your Progress</h3>
            <div className="stats-grid">
              <div className="stat-box">
                <div className="stat-number">{getOverallProgress()}%</div>
                <div className="stat-label">Complete</div>
              </div>
              <div className="stat-box">
                <div className="stat-number">{completedLessons.length}/{lessons.length}</div>
                <div className="stat-label">Completed</div>
              </div>
              <div className="stat-box">
                <div className="stat-number">{currentLessonData.duration}</div>
                <div className="stat-label">Current</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
