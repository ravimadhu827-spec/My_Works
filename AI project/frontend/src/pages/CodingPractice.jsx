import React, { useEffect, useState, useRef } from 'react';
import Editor from '@monaco-editor/react';
import confetti from 'canvas-confetti';
import {
  Play,
  Send,
  RotateCcw,
  Trash2,
  Bookmark,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  HelpCircle,
  Terminal,
  ChevronDown,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import api from '../services/api';
import Loader from '../components/Loader';
import { useTheme } from '../context/ThemeContext';

const CodingPractice = () => {
  const [problems, setProblems] = useState([]);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [code, setCode] = useState('');
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [activeTab, setActiveTab] = useState('testcases'); // 'testcases' or 'submissions'
  const [showHints, setShowHints] = useState(false);
  const [loading, setLoading] = useState(true);

  const { isDark } = useTheme();

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const res = await api.get('/coding-practice/problems');
        setProblems(res.data);
        if (res.data.length > 0) {
          const first = res.data[0];
          setSelectedProblem(first);
          setCode(first.starterCodeJava || '');
        }
      } catch (err) {
        console.error('Error fetching coding problems:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProblems();
  }, []);

  const handleSelectProblem = async (problem) => {
    try {
      const res = await api.get(`/coding-practice/problems/${problem.slug}`);
      setSelectedProblem(res.data);
      setCode(res.data.starterCodeJava || '');
      setResult(null);
      setShowHints(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRunCode = async () => {
    if (!selectedProblem) return;
    try {
      setRunning(true);
      setResult(null);
      const res = await api.post(`/coding-practice/problems/${selectedProblem.id}/run`, {
        code,
        language: 'java',
      });
      setResult(res.data);
      setActiveTab('testcases');
    } catch (err) {
      console.error(err);
      setResult({
        status: 'EXECUTION_ERROR',
        outputLogs: err.response?.data?.message || 'Code execution failed. Please verify syntax.',
        passedTestCases: 0,
        totalTestCases: 0,
        executionTimeMs: 0,
      });
    } finally {
      setRunning(false);
    }
  };

  const handleSubmitCode = async () => {
    if (!selectedProblem) return;
    try {
      setSubmitting(true);
      setResult(null);
      const res = await api.post(`/coding-practice/problems/${selectedProblem.id}/submit`, {
        code,
        language: 'java',
      });
      setResult(res.data);
      setActiveTab('testcases');

      if (res.data.status === 'ACCEPTED') {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        // update solved status in problems list
        setProblems(prev => prev.map(p => p.id === selectedProblem.id ? { ...p, isSolved: true } : p));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleBookmark = async () => {
    if (!selectedProblem) return;
    try {
      const res = await api.post(`/coding-practice/problems/${selectedProblem.id}/toggle-bookmark`);
      setSelectedProblem(prev => ({ ...prev, isBookmarked: res.data.isBookmarked }));
      setProblems(prev => prev.map(p => p.id === selectedProblem.id ? { ...p, isBookmarked: res.data.isBookmarked } : p));
    } catch (err) {
      console.error(err);
    }
  };

  const handleResetCode = () => {
    if (selectedProblem) {
      setCode(selectedProblem.starterCodeJava || '');
      setResult(null);
    }
  };

  const handleClearCode = () => {
    setCode('');
  };

  if (loading) {
    return <Loader text="Loading Monaco coding environment..." />;
  }

  let hints = [];
  if (selectedProblem?.hintsJson) {
    try {
      hints = JSON.parse(selectedProblem.hintsJson);
    } catch (e) {
      hints = [];
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: 'calc(100vh - 100px)' }} className="animate-fade-in">
      {/* Top Header: Problem Selector, Difficulty, Language, Action Buttons */}
      <div className="card" style={{
        padding: '0.75rem 1.25rem',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem'
      }}>
        {/* Left: Problem Selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <select
            value={selectedProblem?.slug || ''}
            onChange={(e) => {
              const p = problems.find(pr => pr.slug === e.target.value);
              if (p) handleSelectProblem(p);
            }}
            className="input-field"
            style={{ fontWeight: 600, fontSize: '0.925rem', minWidth: '260px', padding: '0.45rem 0.85rem' }}
          >
            {problems.map((p) => (
              <option key={p.id} value={p.slug}>
                {p.orderIndex}. {p.title} ({p.difficulty}) {p.isSolved ? '✓' : ''}
              </option>
            ))}
          </select>

          {selectedProblem && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className={`badge ${selectedProblem.difficulty === 'Easy' ? 'badge-success' : selectedProblem.difficulty === 'Medium' ? 'badge-warning' : 'badge-danger'}`}>
                {selectedProblem.difficulty}
              </span>
              <span className="badge badge-purple">{selectedProblem.category}</span>
              {selectedProblem.isSolved && <span className="badge badge-success">Solved ✓</span>}
            </div>
          )}
        </div>

        {/* Right: Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <button
            onClick={handleToggleBookmark}
            title="Bookmark Problem"
            style={{
              padding: '0.5rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid var(--border-subtle)',
              color: selectedProblem?.isBookmarked ? 'var(--color-warning)' : 'var(--text-secondary)',
              backgroundColor: selectedProblem?.isBookmarked ? 'var(--color-warning-bg)' : 'transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              fontSize: '0.825rem',
              fontWeight: 600
            }}
          >
            <Bookmark size={15} fill={selectedProblem?.isBookmarked ? 'currentColor' : 'none'} />
            <span>{selectedProblem?.isBookmarked ? 'Saved' : 'Save'}</span>
          </button>

          <button
            onClick={handleResetCode}
            title="Reset to starter code"
            className="btn-secondary"
            style={{ padding: '0.5rem 0.75rem', fontSize: '0.825rem' }}
          >
            <RotateCcw size={15} />
            <span>Reset</span>
          </button>

          <button
            onClick={handleClearCode}
            title="Clear editor"
            className="btn-secondary"
            style={{ padding: '0.5rem 0.75rem', fontSize: '0.825rem' }}
          >
            <Trash2 size={15} />
            <span>Clear</span>
          </button>

          <button
            onClick={handleRunCode}
            disabled={running || submitting}
            className="btn-secondary"
            style={{
              padding: '0.5rem 1rem',
              fontSize: '0.85rem',
              color: 'var(--color-purple)',
              borderColor: 'var(--color-purple)'
            }}
          >
            <Play size={15} />
            <span>{running ? 'Running...' : 'Run Code'}</span>
          </button>

          <button
            onClick={handleSubmitCode}
            disabled={running || submitting}
            className="btn-primary"
            style={{ padding: '0.5rem 1.15rem', fontSize: '0.85rem' }}
          >
            <Send size={15} />
            <span>{submitting ? 'Evaluating...' : 'Submit Code'}</span>
          </button>
        </div>
      </div>

      {/* Main Split Grid (Problem Details Left, Monaco Editor + Results Right) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(340px, 420px) 1fr',
        gap: '1rem',
        flex: 1,
        minHeight: 0,
      }}>
        {/* Left Problem Description Panel */}
        <div className="card" style={{
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          padding: '1.5rem',
        }}>
          <div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              {selectedProblem?.title}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
              {selectedProblem?.description}
            </p>
          </div>

          {/* Sample Input & Output */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Example Case
            </h4>
            <div style={{ backgroundColor: 'var(--bg-app)', padding: '0.85rem', borderRadius: '0.5rem', border: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                <strong>Input:</strong> <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-purple)' }}>{selectedProblem?.sampleInput}</code>
              </div>
              <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                <strong>Expected Output:</strong> <code style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-blue)' }}>{selectedProblem?.sampleOutput}</code>
              </div>
            </div>
          </div>

          {/* Constraints */}
          {selectedProblem?.constraintsText && (
            <div>
              <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                Constraints
              </h4>
              <pre style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                backgroundColor: 'var(--bg-app)',
                padding: '0.75rem',
                borderRadius: '0.5rem',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
                whiteSpace: 'pre-wrap'
              }}>
                {selectedProblem.constraintsText}
              </pre>
            </div>
          )}

          {/* Hints Section */}
          {hints.length > 0 && (
            <div>
              <button
                onClick={() => setShowHints(!showHints)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: 'var(--color-purple)',
                }}
              >
                <Sparkles size={16} />
                <span>{showHints ? 'Hide Algorithmic Hints' : 'Need a hint?'}</span>
              </button>

              {showHints && (
                <div style={{ marginTop: '0.65rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {hints.map((hint, i) => (
                    <div key={i} style={{
                      padding: '0.65rem 0.85rem',
                      borderRadius: '0.45rem',
                      backgroundColor: 'var(--color-purple-light)',
                      color: 'var(--text-primary)',
                      fontSize: '0.825rem',
                    }}>
                      💡 {hint}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Sandboxed Container Badge */}
          <div style={{
            marginTop: 'auto',
            padding: '0.75rem',
            borderRadius: '0.5rem',
            backgroundColor: 'var(--bg-app)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            fontSize: '0.775rem',
            color: 'var(--text-muted)'
          }}>
            <ShieldCheck size={18} color="var(--color-success)" />
            <span>Sandboxed Execution Active. Arbitrary code isolated from host system.</span>
          </div>
        </div>

        {/* Right Editor & Results Split */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', minHeight: 0 }}>
          {/* Monaco Editor Container */}
          <div className="card" style={{ flex: '1 1 55%', padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{
              padding: '0.5rem 1rem',
              backgroundColor: isDark ? '#111827' : '#F1F5F9',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Terminal size={15} />
                <span>Java 17 (Solution.java)</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Monaco Editor Active</span>
            </div>

            <div style={{ flex: 1, minHeight: 0 }}>
              <Editor
                height="100%"
                language="java"
                theme={isDark ? 'vs-dark' : 'vs-light'}
                value={code}
                onChange={(val) => setCode(val || '')}
                options={{
                  fontSize: 14,
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  wordWrap: 'on',
                  automaticLayout: true,
                  tabSize: 4,
                }}
              />
            </div>
          </div>

          {/* Bottom Panel: Test Cases & Execution Results */}
          <div className="card" style={{ flex: '1 1 45%', padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button
                  onClick={() => setActiveTab('testcases')}
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: activeTab === 'testcases' ? 'var(--color-purple)' : 'var(--text-muted)',
                    borderBottom: activeTab === 'testcases' ? '2px solid var(--color-purple)' : 'none',
                    paddingBottom: '0.25rem'
                  }}
                >
                  Test Results
                </button>
                <button
                  onClick={() => setActiveTab('submissions')}
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: activeTab === 'submissions' ? 'var(--color-purple)' : 'var(--text-muted)',
                    borderBottom: activeTab === 'submissions' ? '2px solid var(--color-purple)' : 'none',
                    paddingBottom: '0.25rem'
                  }}
                >
                  Submission History ({selectedProblem?.submissions?.length || 0})
                </button>
              </div>

              {result && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <span className={`badge ${result.status === 'ACCEPTED' ? 'badge-success' : 'badge-danger'}`}>
                    {result.status}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={13} />
                    {result.executionTimeMs} ms
                  </span>
                </div>
              )}
            </div>

            {activeTab === 'testcases' ? (
              result ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                    {result.status === 'ACCEPTED' ? (
                      <CheckCircle2 size={18} color="var(--color-success)" />
                    ) : (
                      <XCircle size={18} color="var(--color-danger)" />
                    )}
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                      Passed {result.passedTestCases} of {result.totalTestCases} test cases
                    </span>
                  </div>

                  {/* Test case breakdown items */}
                  {result.testResults && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      {result.testResults.map((tc, idx) => (
                        <div key={idx} style={{
                          padding: '0.65rem 0.85rem',
                          borderRadius: '0.45rem',
                          backgroundColor: 'var(--bg-app)',
                          border: '1px solid var(--border-subtle)',
                          fontSize: '0.825rem',
                        }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                            <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                              Case {tc.testCaseIndex} {tc.isHidden ? '(Hidden Test)' : ''}
                            </span>
                            <span style={{ color: tc.passed ? 'var(--color-success)' : 'var(--color-danger)', fontWeight: 600 }}>
                              {tc.passed ? 'Passed ✓' : 'Failed ✗'}
                            </span>
                          </div>
                          {!tc.isHidden && (
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                              <div>Input: <code style={{ color: 'var(--color-purple)' }}>{tc.input}</code></div>
                              <div>Expected: <code style={{ color: 'var(--color-blue)' }}>{tc.expectedOutput}</code></div>
                              <div>Actual: <code>{tc.actualOutput}</code></div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Execution Logs */}
                  {result.outputLogs && (
                    <div style={{
                      padding: '0.65rem',
                      borderRadius: '0.45rem',
                      backgroundColor: 'var(--bg-code)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.75rem',
                      color: 'var(--text-secondary)',
                      whiteSpace: 'pre-wrap'
                    }}>
                      {result.outputLogs}
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '1.5rem 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  Click <strong>Run Code</strong> to test against sample cases, or <strong>Submit Code</strong> to evaluate all test cases.
                </div>
              )
            ) : (
              /* Submissions History Tab */
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {selectedProblem?.submissions && selectedProblem.submissions.length > 0 ? (
                  selectedProblem.submissions.map((sub) => (
                    <div key={sub.id} style={{
                      padding: '0.65rem 0.85rem',
                      borderRadius: '0.45rem',
                      backgroundColor: 'var(--bg-app)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.825rem'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <span className={`badge ${sub.status === 'ACCEPTED' ? 'badge-success' : 'badge-danger'}`}>
                          {sub.status}
                        </span>
                        <span style={{ color: 'var(--text-secondary)' }}>
                          Passed {sub.passedTestCases}/{sub.totalTestCases}
                        </span>
                      </div>
                      <div style={{ color: 'var(--text-muted)' }}>
                        {new Date(sub.createdAt).toLocaleString()}
                      </div>
                    </div>
                  ))
                ) : (
                  <p style={{ textAlign: 'center', padding: '1.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                    No submissions recorded yet for this problem.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodingPractice;
