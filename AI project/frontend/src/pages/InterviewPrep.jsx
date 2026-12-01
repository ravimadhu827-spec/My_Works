import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Search,
  CheckCircle,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Lightbulb,
  Code,
  Sparkles,
  HelpCircle,
  Filter
} from 'lucide-react';
import api from '../services/api';
import Loader from '../components/Loader';

const categories = [
  { id: 'ALL', name: 'All Categories' },
  { id: 'CORE_JAVA', name: 'Core Java' },
  { id: 'OOP', name: 'OOP Principles' },
  { id: 'ADVANCED_JAVA', name: 'Advanced Java' },
  { id: 'SPRING', name: 'Spring Boot' },
  { id: 'DATABASE', name: 'Database & SQL' },
  { id: 'FRONTEND', name: 'Frontend React' },
];

const difficulties = ['ALL', 'BEGINNER', 'INTERMEDIATE', 'ADVANCED'];

const InterviewPrep = () => {
  const [questions, setQuestions] = useState([]);
  const [category, setCategory] = useState('ALL');
  const [difficulty, setDifficulty] = useState('ALL');
  const [search, setSearch] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedMcqOption, setSelectedMcqOption] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const res = await api.get('/interview-prep/questions', {
        params: {
          category: category !== 'ALL' ? category : undefined,
          difficulty: difficulty !== 'ALL' ? difficulty : undefined,
          search: search.trim() || undefined,
        },
      });
      setQuestions(res.data);
      setCurrentIndex(0);
      setShowAnswer(false);
      setSelectedMcqOption(null);
    } catch (err) {
      console.error('Error fetching questions:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [category, difficulty]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchQuestions();
  };

  const currentQ = questions[currentIndex];

  const handleToggleComplete = async () => {
    if (!currentQ) return;
    try {
      const res = await api.post(`/interview-prep/questions/${currentQ.id}/toggle-complete`);
      setQuestions(prev => prev.map((q, idx) => idx === currentIndex ? { ...q, isCompleted: res.data.isCompleted } : q));
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleBookmark = async () => {
    if (!currentQ) return;
    try {
      const res = await api.post(`/interview-prep/questions/${currentQ.id}/toggle-bookmark`);
      setQuestions(prev => prev.map((q, idx) => idx === currentIndex ? { ...q, isBookmarked: res.data.isBookmarked } : q));
    } catch (err) {
      console.error(err);
    }
  };

  const completedCount = questions.filter(q => q.isCompleted).length;
  const progressPct = questions.length > 0 ? Math.round((completedCount * 100) / questions.length) : 0;

  let mcqOptions = [];
  if (currentQ?.optionsJson) {
    try {
      mcqOptions = JSON.parse(currentQ.optionsJson);
    } catch (e) {
      mcqOptions = [];
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="animate-fade-in">
      {/* Category Pills Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.65rem',
        overflowX: 'auto',
        paddingBottom: '0.5rem'
      }}>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '9999px',
              fontSize: '0.85rem',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              border: '1px solid',
              borderColor: category === c.id ? 'var(--color-purple)' : 'var(--border-subtle)',
              backgroundColor: category === c.id ? 'var(--color-purple)' : 'var(--bg-card)',
              color: category === c.id ? '#FFFFFF' : 'var(--text-secondary)',
              transition: 'all 0.2s ease',
            }}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Filter and Search Bar */}
      <div className="card" style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        padding: '1rem 1.5rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>
            <Filter size={16} />
            <span>Difficulty:</span>
          </div>
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                padding: '0.25rem 0.65rem',
                borderRadius: '6px',
                border: '1px solid',
                borderColor: difficulty === d ? 'var(--color-purple)' : 'var(--border-subtle)',
                backgroundColor: difficulty === d ? 'var(--color-purple-light)' : 'transparent',
                color: difficulty === d ? 'var(--color-purple)' : 'var(--text-secondary)',
              }}
            >
              {d}
            </button>
          ))}
        </div>

        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ position: 'relative' }}>
            <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search concepts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field"
              style={{ padding: '0.45rem 1rem 0.45rem 2rem', fontSize: '0.85rem', width: '220px' }}
            />
          </div>
          <button type="submit" className="btn-secondary" style={{ padding: '0.45rem 0.85rem', fontSize: '0.85rem' }}>
            Search
          </button>
        </form>
      </div>

      {/* Progress Bar Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Showing <strong>{questions.length}</strong> questions in category
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            Completed: {completedCount}/{questions.length} ({progressPct}%)
          </span>
          <div style={{ width: '120px', height: '8px', borderRadius: '4px', backgroundColor: 'var(--border-subtle)', overflow: 'hidden' }}>
            <div style={{ width: `${progressPct}%`, height: '100%', backgroundColor: 'var(--color-success)', transition: 'width 0.3s ease' }} />
          </div>
        </div>
      </div>

      {loading ? (
        <Loader text="Loading interview question bank..." />
      ) : questions.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3.5rem' }}>
          <HelpCircle size={48} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            No Questions Found
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Try adjusting your search keywords or switching categories.
          </p>
        </div>
      ) : (
        /* Main Question Card */
        <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Top Controls: Meta, Difficulty, Bookmark, Complete */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span className="badge badge-purple">{currentQ.category?.replace('_', ' ')}</span>
              {currentQ.subcategory && <span className="badge badge-blue">{currentQ.subcategory}</span>}
              <span className={`badge ${currentQ.difficulty === 'ADVANCED' ? 'badge-danger' : currentQ.difficulty === 'INTERMEDIATE' ? 'badge-warning' : 'badge-success'}`}>
                {currentQ.difficulty}
              </span>
              {currentQ.isFrequentlyAsked && (
                <span className="badge badge-purple" style={{ background: 'linear-gradient(135deg, #7C3AED, #2563EB)', color: '#FFFFFF' }}>
                  Frequently Asked
                </span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button
                onClick={handleToggleBookmark}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 0.85rem',
                  borderRadius: '6px',
                  border: '1px solid var(--border-subtle)',
                  color: currentQ.isBookmarked ? 'var(--color-warning)' : 'var(--text-secondary)',
                  backgroundColor: currentQ.isBookmarked ? 'var(--color-warning-bg)' : 'transparent',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                }}
              >
                <Bookmark size={16} fill={currentQ.isBookmarked ? 'currentColor' : 'none'} />
                <span>{currentQ.isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
              </button>

              <button
                onClick={handleToggleComplete}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.45rem 0.85rem',
                  borderRadius: '6px',
                  border: '1px solid var(--border-subtle)',
                  color: currentQ.isCompleted ? 'var(--color-success)' : 'var(--text-secondary)',
                  backgroundColor: currentQ.isCompleted ? 'var(--color-success-bg)' : 'transparent',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                }}
              >
                <CheckCircle size={16} />
                <span>{currentQ.isCompleted ? 'Completed' : 'Mark as Completed'}</span>
              </button>
            </div>
          </div>

          {/* Question Text */}
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-purple)', marginBottom: '0.25rem' }}>
              Question {currentIndex + 1} of {questions.length}
            </div>
            <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1rem', letterSpacing: '-0.01em' }}>
              {currentQ.title}
            </h3>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-primary)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
              {currentQ.questionText}
            </p>
          </div>

          {/* MCQ Options If Question Type is MCQ */}
          {mcqOptions.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Select the correct option:</p>
              {mcqOptions.map((opt, i) => {
                const isSelected = selectedMcqOption === opt;
                const isCorrect = showAnswer && opt === currentQ.correctAnswer;
                const isWrong = showAnswer && isSelected && opt !== currentQ.correctAnswer;

                let border = 'var(--border-subtle)';
                let bg = 'var(--bg-card)';
                if (isSelected) {
                  border = 'var(--color-purple)';
                  bg = 'var(--color-purple-light)';
                }
                if (isCorrect) {
                  border = 'var(--color-success)';
                  bg = 'var(--color-success-bg)';
                } else if (isWrong) {
                  border = 'var(--color-danger)';
                  bg = 'var(--color-danger-bg)';
                }

                return (
                  <button
                    key={i}
                    onClick={() => setSelectedMcqOption(opt)}
                    style={{
                      textAlign: 'left',
                      padding: '0.85rem 1.15rem',
                      borderRadius: '0.5rem',
                      border: `1px solid ${border}`,
                      backgroundColor: bg,
                      fontSize: '0.925rem',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <span>{opt}</span>
                    {isCorrect && <CheckCircle size={18} color="var(--color-success)" />}
                  </button>
                );
              })}
            </div>
          )}

          {/* Show / Hide Answer Action */}
          <div>
            <button
              onClick={() => setShowAnswer(prev => !prev)}
              className="btn-secondary"
              style={{ padding: '0.65rem 1.25rem', fontSize: '0.9rem' }}
            >
              {showAnswer ? <EyeOff size={18} /> : <Eye size={18} />}
              <span>{showAnswer ? 'Hide Answer & Explanation' : 'Reveal Answer & Deep Dive'}</span>
            </button>
          </div>

          {/* Answer Breakdown Panel */}
          {showAnswer && (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              padding: '1.5rem',
              borderRadius: '0.75rem',
              backgroundColor: 'var(--bg-app)',
              border: '1px solid var(--border-subtle)',
            }} className="animate-fade-in">
              {/* Correct Answer */}
              <div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-purple)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <CheckCircle size={18} />
                  <span>Correct Answer</span>
                </h4>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                  {currentQ.correctAnswer}
                </p>
              </div>

              {/* Simple Explanation */}
              {currentQ.explanation && (
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-blue)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Lightbulb size={18} />
                    <span>Simple Explanation</span>
                  </h4>
                  <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    {currentQ.explanation}
                  </p>
                </div>
              )}

              {/* Example Code */}
              {currentQ.exampleCode && (
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Code size={18} />
                    <span>Code Example</span>
                  </h4>
                  <pre style={{
                    padding: '1rem',
                    borderRadius: '0.5rem',
                    backgroundColor: 'var(--bg-code)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                    color: 'var(--text-primary)',
                    overflowX: 'auto',
                    border: '1px solid var(--border-subtle)',
                  }}>
                    <code>{currentQ.exampleCode}</code>
                  </pre>
                </div>
              )}

              {/* Interview Tip */}
              {currentQ.interviewTip && (
                <div style={{
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  backgroundColor: 'var(--color-purple-light)',
                  border: '1px solid var(--color-purple)',
                }}>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-purple)', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Sparkles size={16} />
                    <span>Candidate Interview Tip</span>
                  </h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                    {currentQ.interviewTip}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Navigation Buttons: Previous / Next */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '1.25rem',
            marginTop: '0.5rem'
          }}>
            <button
              onClick={() => {
                if (currentIndex > 0) {
                  setCurrentIndex(currentIndex - 1);
                  setShowAnswer(false);
                  setSelectedMcqOption(null);
                }
              }}
              disabled={currentIndex === 0}
              className="btn-secondary"
            >
              <ChevronLeft size={18} />
              <span>Previous Question</span>
            </button>

            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {currentIndex + 1} of {questions.length}
            </span>

            <button
              onClick={() => {
                if (currentIndex < questions.length - 1) {
                  setCurrentIndex(currentIndex + 1);
                  setShowAnswer(false);
                  setSelectedMcqOption(null);
                }
              }}
              disabled={currentIndex === questions.length - 1}
              className="btn-primary"
            >
              <span>Next Question</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewPrep;
