import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  BotMessageSquare,
  Sparkles,
  Send,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Award,
  Layers,
  History,
  AlertCircle,
  HelpCircle,
  TrendingUp,
  RotateCcw
} from 'lucide-react';
import api from '../services/api';
import Loader from '../components/Loader';

const MockInterview = () => {
  // Setup state
  const [interviewType, setInterviewType] = useState('Technical');
  const [technology, setTechnology] = useState('Java');
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [totalQuestions, setTotalQuestions] = useState(5);

  // Active session state
  const [session, setSession] = useState(null); // { interviewId, currentQuestion, questionIndex, totalQuestions }
  const [userAnswer, setUserAnswer] = useState('');
  const [evaluating, setEvaluating] = useState(false);
  const [lastEval, setLastEval] = useState(null); // { score, feedback, missingConcepts }
  const [finalReport, setFinalReport] = useState(null);
  const [previousSessions, setPreviousSessions] = useState([]);
  const [showSessionsList, setShowSessionsList] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPreviousSessions();
  }, []);

  const fetchPreviousSessions = async () => {
    try {
      const res = await api.get('/mock-interview/sessions');
      setPreviousSessions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleStartInterview = async () => {
    try {
      setLoading(true);
      const res = await api.post('/mock-interview/start', {
        interviewType,
        technology,
        difficulty,
        totalQuestions: parseInt(totalQuestions),
      });
      setSession(res.data);
      setUserAnswer('');
      setLastEval(null);
      setFinalReport(null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim() || !session) return;
    try {
      setEvaluating(true);
      const res = await api.post(`/mock-interview/${session.interviewId}/submit-answer`, {
        questionText: session.currentQuestion,
        userAnswer: userAnswer.trim(),
        currentQuestionIndex: session.questionIndex,
      });

      setLastEval(res.data);

      if (res.data.isFinished) {
        setFinalReport(res.data.finalReport);
        setSession(null);
        fetchPreviousSessions();
        if (res.data.finalReport?.overallScore >= 70) {
          confetti({ particleCount: 80, spread: 60 });
        }
      } else {
        // Prepare next question transition
        setSession(prev => ({
          ...prev,
          currentQuestion: res.data.nextQuestion,
          questionIndex: res.data.nextQuestionIndex,
        }));
        setUserAnswer('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setEvaluating(false);
    }
  };

  const viewPreviousReport = async (interviewId) => {
    try {
      setLoading(true);
      const res = await api.get(`/mock-interview/${interviewId}/report`);
      setFinalReport(res.data);
      setSession(null);
      setShowSessionsList(false);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="animate-fade-in">
      {/* Header */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(16, 185, 129, 0.08) 100%)',
        borderColor: 'rgba(124, 58, 237, 0.2)',
        padding: '1.75rem 2rem',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
        borderRadius: '1rem'
      }}>
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.2rem 0.65rem',
            borderRadius: '9999px',
            backgroundColor: 'var(--color-purple-light)',
            color: 'var(--color-purple)',
            fontSize: '0.75rem',
            fontWeight: 700,
            marginBottom: '0.5rem',
            textTransform: 'uppercase'
          }}>
            <Sparkles size={14} />
            <span>AI Mock Interview Simulator</span>
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>
            Simulate Realistic Technical Rounds
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Get evaluated on technical depth, accuracy, and missing architectural concepts with actionable candidate scorecards.
          </p>
        </div>

        <button
          onClick={() => setShowSessionsList(!showSessionsList)}
          className="btn-secondary"
          style={{ padding: '0.65rem 1.15rem', fontSize: '0.85rem' }}
        >
          <History size={16} />
          <span>Past Interviews ({previousSessions.length})</span>
        </button>
      </div>

      {loading ? (
        <Loader text="Loading mock interview environment..." />
      ) : finalReport ? (
        /* Final Interview Performance Report */
        <div className="card animate-fade-in" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.5rem' }}>
            <div>
              <span className="badge badge-purple" style={{ marginBottom: '0.5rem' }}>
                Completed Session #{finalReport.interviewId}
              </span>
              <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Interview Performance Scorecard
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                {finalReport.interviewType} Round &bull; {finalReport.technology} &bull; {finalReport.difficulty}
              </p>
            </div>

            <button
              onClick={() => { setFinalReport(null); setSession(null); }}
              className="btn-primary"
            >
              <RotateCcw size={16} />
              <span>Start New Interview</span>
            </button>
          </div>

          {/* Metric Highlights */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
            <div className="card" style={{ textAlign: 'center', padding: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Overall Score</span>
              <h2 style={{ fontSize: '2.75rem', fontWeight: 900, color: finalReport.overallScore >= 70 ? 'var(--color-success)' : 'var(--color-warning)', margin: '0.25rem 0' }}>
                {finalReport.overallScore}
                <span style={{ fontSize: '1.25rem', color: 'var(--text-muted)' }}>/100</span>
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Based on technical rigor</span>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Strong Answers</span>
              <h2 style={{ fontSize: '2.75rem', fontWeight: 900, color: 'var(--color-success)', margin: '0.25rem 0' }}>
                {finalReport.correctAnswers}
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Scored 70% or higher</span>
            </div>

            <div className="card" style={{ textAlign: 'center', padding: '1.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Needs Expansion</span>
              <h2 style={{ fontSize: '2.75rem', fontWeight: 900, color: 'var(--color-warning)', margin: '0.25rem 0' }}>
                {finalReport.incompleteAnswers}
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Under 70% depth</span>
            </div>
          </div>

          {/* Qualitative Insights */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div style={{ padding: '1.25rem', borderRadius: '0.75rem', backgroundColor: 'var(--color-success-bg)', border: '1px solid var(--color-success)' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-success)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={18} />
                <span>Demonstrated Strengths</span>
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                {finalReport.strengths}
              </p>
            </div>

            <div style={{ padding: '1.25rem', borderRadius: '0.75rem', backgroundColor: 'var(--color-warning-bg)', border: '1px solid var(--color-warning)' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-warning)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <AlertCircle size={18} />
                <span>Knowledge Gaps & Weaknesses</span>
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.6 }}>
                {finalReport.weaknesses}
              </p>
            </div>
          </div>

          {/* Actionable Improvement Tips */}
          <div style={{ padding: '1.25rem', borderRadius: '0.75rem', backgroundColor: 'var(--color-purple-light)', border: '1px solid var(--color-purple)' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--color-purple)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={18} />
              <span>Senior Interviewer Advice</span>
            </h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.6, marginBottom: '0.5rem' }}>
              {finalReport.suggestions}
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {finalReport.technicalFeedback}
            </p>
          </div>

          {/* Question by question answers review */}
          {finalReport.answers && finalReport.answers.length > 0 && (
            <div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1rem' }}>
                Turn-by-Turn Breakdown ({finalReport.answers.length} Questions)
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {finalReport.answers.map((ans, idx) => (
                  <div key={idx} style={{
                    padding: '1.25rem',
                    borderRadius: '0.65rem',
                    backgroundColor: 'var(--bg-app)',
                    border: '1px solid var(--border-subtle)',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <span style={{ fontWeight: 700, color: 'var(--color-purple)', fontSize: '0.9rem' }}>
                        Q{idx + 1}: {ans.questionText}
                      </span>
                      <span className={`badge ${ans.score >= 70 ? 'badge-success' : 'badge-warning'}`}>
                        Score: {ans.score}/100
                      </span>
                    </div>

                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', whiteSpace: 'pre-wrap' }}>
                      <strong>Your Answer:</strong> {ans.userAnswer}
                    </div>

                    <div style={{ fontSize: '0.825rem', color: 'var(--text-primary)', backgroundColor: 'var(--bg-card)', padding: '0.65rem', borderRadius: '0.4rem' }}>
                      <strong>Feedback:</strong> {ans.feedback}
                      {ans.missingConcepts && (
                        <div style={{ marginTop: '0.25rem', color: 'var(--color-danger)' }}>
                          <strong>Missing Key Concepts:</strong> {ans.missingConcepts}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : session ? (
        /* Active Interview In-Progress Flow */
        <div className="card animate-fade-in" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Header tracker */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <span className="badge badge-purple">{session.interviewType}</span>
              <span className="badge badge-blue">{session.technology}</span>
              <span className="badge badge-warning">{session.difficulty}</span>
            </div>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              Question {session.questionIndex} of {session.totalQuestions}
            </span>
          </div>

          {/* Current Question */}
          <div style={{ padding: '1.5rem', borderRadius: '0.75rem', backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-subtle)' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--color-purple)', textTransform: 'uppercase', display: 'block', marginBottom: '0.35rem' }}>
              Interviewer Prompt
            </span>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.5 }}>
              {session.currentQuestion}
            </h3>
          </div>

          {/* User Answer Textarea */}
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Your Technical Answer
            </label>
            <textarea
              rows={6}
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              placeholder="Explain the technical concepts, internal mechanisms, complexity trade-offs, and edge cases clearly..."
              className="input-field"
              style={{ width: '100%', resize: 'vertical', lineHeight: 1.6, fontSize: '0.95rem' }}
            />
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
              Tip: Structure your thoughts: 1) Definition & Purpose, 2) Internal Architecture/Working, 3) Real-world Trade-offs.
            </p>
          </div>

          {/* Feedback from previous answer if just submitted */}
          {lastEval && (
            <div style={{
              padding: '1rem 1.25rem',
              borderRadius: '0.65rem',
              backgroundColor: lastEval.score >= 70 ? 'var(--color-success-bg)' : 'var(--color-warning-bg)',
              border: `1px solid ${lastEval.score >= 70 ? 'var(--color-success)' : 'var(--color-warning)'}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                <span style={{ fontWeight: 700, fontSize: '0.9rem', color: lastEval.score >= 70 ? 'var(--color-success)' : 'var(--color-warning)' }}>
                  Evaluated: {lastEval.score}/100
                </span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                {lastEval.feedback}
              </p>
            </div>
          )}

          {/* Actions */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
            <button
              onClick={() => setSession(null)}
              className="btn-secondary"
            >
              Abandon Session
            </button>

            <button
              onClick={handleSubmitAnswer}
              disabled={evaluating || !userAnswer.trim()}
              className="btn-primary"
              style={{ padding: '0.75rem 1.75rem' }}
            >
              <span>{evaluating ? 'Evaluating Answer...' : session.questionIndex === session.totalQuestions ? 'Submit & Finish Interview' : 'Submit & Next Question'}</span>
              {!evaluating && <Send size={16} />}
            </button>
          </div>
        </div>
      ) : (
        /* Interview Setup Card */
        <div className="card" style={{ maxWidth: '680px', margin: '0 auto', width: '100%', padding: '2.5rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Configure Your Mock Session
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Select target role parameters for your personalized simulated round
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Interview Type */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                Interview Round Type
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
                {['Technical', 'HR', 'Mixed'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setInterviewType(t)}
                    style={{
                      padding: '0.75rem',
                      borderRadius: '0.5rem',
                      border: '1px solid',
                      borderColor: interviewType === t ? 'var(--color-purple)' : 'var(--border-subtle)',
                      backgroundColor: interviewType === t ? 'var(--color-purple-light)' : 'transparent',
                      color: interviewType === t ? 'var(--color-purple)' : 'var(--text-primary)',
                      fontWeight: 600,
                      fontSize: '0.9rem'
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Technology */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                Primary Technology / Focus
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.65rem' }}>
                {['Java', 'SQL', 'Spring Boot', 'React', 'Full Stack'].map((tech) => (
                  <button
                    key={tech}
                    type="button"
                    onClick={() => setTechnology(tech)}
                    style={{
                      padding: '0.65rem',
                      borderRadius: '0.5rem',
                      border: '1px solid',
                      borderColor: technology === tech ? 'var(--color-blue)' : 'var(--border-subtle)',
                      backgroundColor: technology === tech ? 'var(--color-blue-light)' : 'transparent',
                      color: technology === tech ? 'var(--color-blue)' : 'var(--text-primary)',
                      fontWeight: 600,
                      fontSize: '0.85rem'
                    }}
                  >
                    {tech}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                Difficulty Level
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
                {['Beginner', 'Intermediate', 'Advanced'].map((diff) => (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => setDifficulty(diff)}
                    style={{
                      padding: '0.65rem',
                      borderRadius: '0.5rem',
                      border: '1px solid',
                      borderColor: difficulty === diff ? 'var(--color-purple)' : 'var(--border-subtle)',
                      backgroundColor: difficulty === diff ? 'var(--color-purple-light)' : 'transparent',
                      color: difficulty === diff ? 'var(--color-purple)' : 'var(--text-primary)',
                      fontWeight: 600,
                      fontSize: '0.85rem'
                    }}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Count */}
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                Number of Questions
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
                {[5, 10, 15].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setTotalQuestions(cnt)}
                    style={{
                      padding: '0.65rem',
                      borderRadius: '0.5rem',
                      border: '1px solid',
                      borderColor: totalQuestions === cnt ? 'var(--color-purple)' : 'var(--border-subtle)',
                      backgroundColor: totalQuestions === cnt ? 'var(--color-purple)' : 'transparent',
                      color: totalQuestions === cnt ? '#FFFFFF' : 'var(--text-primary)',
                      fontWeight: 600,
                      fontSize: '0.875rem'
                    }}
                  >
                    {cnt} Questions
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleStartInterview}
              className="btn-primary"
              style={{ width: '100%', padding: '0.85rem', fontSize: '1rem', marginTop: '0.5rem' }}
            >
              <span>Begin Simulated Interview</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Previous Sessions Modal Drawer */}
      {showSessionsList && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          zIndex: 60,
          display: 'flex',
          justifyContent: 'flex-end'
        }}>
          <div style={{
            width: '100%',
            maxWidth: '460px',
            height: '100%',
            backgroundColor: 'var(--bg-card)',
            padding: '2rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>Past Mock Sessions</h3>
              <button onClick={() => setShowSessionsList(false)} className="btn-secondary" style={{ padding: '0.35rem 0.65rem' }}>Close</button>
            </div>

            {previousSessions.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', margin: 'auto' }}>No completed mock interviews yet.</p>
            ) : (
              previousSessions.map((s) => (
                <div key={s.id} onClick={() => viewPreviousReport(s.id)} style={{
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: 'var(--bg-app)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <span className="badge badge-purple">{s.technology}</span>
                    <span className={`badge ${s.overallScore >= 70 ? 'badge-success' : 'badge-warning'}`}>
                      Score: {s.overallScore}/100
                    </span>
                  </div>
                  <h5 style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    {s.interviewType} Interview ({s.difficulty})
                  </h5>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Completed on {new Date(s.startedAt).toLocaleDateString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MockInterview;
