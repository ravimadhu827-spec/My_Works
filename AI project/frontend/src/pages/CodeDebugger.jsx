import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import {
  Bug,
  Sparkles,
  Play,
  RotateCcw,
  Trash2,
  Copy,
  Check,
  History,
  ShieldAlert,
  CheckCircle2,
  Cpu,
  Layers,
  ArrowRight
} from 'lucide-react';
import api from '../services/api';
import Loader from '../components/Loader';
import { useTheme } from '../context/ThemeContext';

const sampleSnippets = {
  java: `public class Main {
    public static void main(String[] args) {
        int a = 10
        System.out.println(a);
    }
}`,
  javascript: `const count = 10;
count = 20;
console.log("Count is: " + count);`,
  python: `def greet(name):
    print "Hello " + name

greet("CodeCoach")`,
  sql: `SELECT id, name, salary
WHERE salary > 50000;`,
};

const CodeDebugger = () => {
  const [language, setLanguage] = useState('java');
  const [code, setCode] = useState(sampleSnippets.java);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [copied, setCopied] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const { isDark } = useTheme();

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const res = await api.get('/debugger/sessions');
      setSessions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    setCode(sampleSnippets[newLang] || '');
    setAnalysis(null);
  };

  const handleAnalyze = async () => {
    if (!code.trim()) return;
    try {
      setAnalyzing(true);
      setAnalysis(null);
      const res = await api.post('/debugger/analyze', { language, code });
      setAnalysis(res.data);
      fetchSessions();
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleCopyCode = () => {
    if (analysis?.correctedCode) {
      navigator.clipboard.writeText(analysis.correctedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const loadPreviousSession = (session) => {
    setLanguage(session.language);
    setCode(session.originalCode);
    setAnalysis({
      errorType: session.errorType,
      errorDescription: session.errorDescription,
      errorLocation: session.errorLocation,
      correctedCode: session.correctedCode,
      explanation: session.explanation,
      suggestions: session.suggestions,
      complexityInfo: session.complexityInfo,
      isAiGenerated: session.isAiGenerated,
      engineSource: session.isAiGenerated ? 'Gemini AI Neural Engine' : 'Deterministic Rule-Based Engine (Fallback Active)'
    });
    setShowHistory(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="animate-fade-in">
      {/* Header Banner */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(239, 68, 68, 0.08) 100%)',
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
            backgroundColor: 'var(--color-danger-bg)',
            color: 'var(--color-danger)',
            fontSize: '0.75rem',
            fontWeight: 700,
            marginBottom: '0.5rem',
            textTransform: 'uppercase'
          }}>
            <Bug size={14} />
            <span>Intelligent Code Diagnostics</span>
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>
            Find Errors. Understand Code. Improve Your Skills.
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Inspect syntax, logic bugs, and runtime pitfalls with line-by-line explanations and clean refactorings.
          </p>
        </div>

        <button
          onClick={() => setShowHistory(!showHistory)}
          className="btn-secondary"
          style={{ padding: '0.65rem 1.15rem', fontSize: '0.85rem' }}
        >
          <History size={16} />
          <span>Previous Sessions ({sessions.length})</span>
        </button>
      </div>

      {/* Language Selector & Controls */}
      <div className="card" style={{
        padding: '0.75rem 1.25rem',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem'
      }}>
        {/* Language Tabs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {['java', 'javascript', 'python', 'sql'].map((lang) => (
            <button
              key={lang}
              onClick={() => handleLanguageChange(lang)}
              style={{
                padding: '0.45rem 1rem',
                borderRadius: '6px',
                fontSize: '0.85rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                border: '1px solid',
                borderColor: language === lang ? 'var(--color-purple)' : 'var(--border-subtle)',
                backgroundColor: language === lang ? 'var(--color-purple)' : 'transparent',
                color: language === lang ? '#FFFFFF' : 'var(--text-secondary)',
                transition: 'all 0.2s ease',
              }}
            >
              {lang}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <button
            onClick={() => setCode(sampleSnippets[language] || '')}
            className="btn-secondary"
            style={{ padding: '0.45rem 0.85rem', fontSize: '0.825rem' }}
          >
            Load Sample Bug
          </button>
          <button
            onClick={() => setCode('')}
            className="btn-secondary"
            style={{ padding: '0.45rem 0.85rem', fontSize: '0.825rem' }}
          >
            <Trash2 size={15} />
            <span>Clear</span>
          </button>
          <button
            onClick={handleAnalyze}
            disabled={analyzing || !code.trim()}
            className="btn-primary"
            style={{ padding: '0.45rem 1.25rem', fontSize: '0.85rem' }}
          >
            <Sparkles size={16} />
            <span>{analyzing ? 'Analyzing Code...' : 'Analyze Code'}</span>
          </button>
        </div>
      </div>

      {/* Split Grid: Editor (Left) & Diagnostics Result (Right) */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(350px, 1fr) minmax(380px, 1.1fr)',
        gap: '1.25rem',
        alignItems: 'stretch'
      }}>
        {/* Code Editor */}
        <div className="card" style={{ padding: '0', display: 'flex', flexDirection: 'column', height: '560px', overflow: 'hidden' }}>
          <div style={{
            padding: '0.65rem 1rem',
            backgroundColor: isDark ? '#111827' : '#F1F5F9',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)'
          }}>
            <span>Code Input ({language.toUpperCase()})</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Paste your snippet here</span>
          </div>

          <div style={{ flex: 1 }}>
            <Editor
              height="100%"
              language={language === 'js' ? 'javascript' : language}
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

        {/* Diagnostics & AI Analysis Panel */}
        <div className="card" style={{ padding: '1.5rem', overflowY: 'auto', height: '560px', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {analyzing ? (
            <div style={{ margin: 'auto', textAlign: 'center' }}>
              <Loader text="Inspecting syntax trees, runtime paths, and logical assertions..." />
            </div>
          ) : analysis ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Engine Source Badge */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className={`badge ${analysis.isAiGenerated ? 'badge-purple' : 'badge-warning'}`} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Cpu size={14} />
                  <span>{analysis.engineSource}</span>
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Diagnostic Report</span>
              </div>

              {/* Error Header */}
              <div style={{
                padding: '1rem',
                borderRadius: '0.65rem',
                backgroundColor: 'var(--color-danger-bg)',
                border: '1px solid var(--color-danger)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-danger)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.35rem' }}>
                  <ShieldAlert size={18} />
                  <span>{analysis.errorType}</span>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  {analysis.errorDescription}
                </p>
                {analysis.errorLocation && (
                  <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <strong>Problematic Section:</strong> <code style={{ color: 'var(--color-danger)', fontFamily: 'var(--font-mono)' }}>{analysis.errorLocation}</code>
                  </div>
                )}
              </div>

              {/* Corrected Code */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <CheckCircle2 size={16} color="var(--color-success)" />
                    <span>Corrected Code</span>
                  </h4>
                  <button
                    onClick={handleCopyCode}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: copied ? 'var(--color-success)' : 'var(--color-purple)',
                    }}
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                  </button>
                </div>
                <pre style={{
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  backgroundColor: 'var(--bg-code)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.825rem',
                  color: 'var(--text-primary)',
                  overflowX: 'auto',
                  border: '1px solid var(--border-subtle)',
                  whiteSpace: 'pre-wrap'
                }}>
                  <code>{analysis.correctedCode}</code>
                </pre>
              </div>

              {/* Line-by-line Explanation */}
              {analysis.explanation && (
                <div>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-blue)', marginBottom: '0.35rem' }}>
                    Explanation of Fix
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                    {analysis.explanation}
                  </p>
                </div>
              )}

              {/* Suggestions & Best Practices */}
              {analysis.suggestions && (
                <div>
                  <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-purple)', marginBottom: '0.35rem' }}>
                    Senior Engineering Tips
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                    {analysis.suggestions}
                  </p>
                </div>
              )}

              {/* Complexity Analysis */}
              {analysis.complexityInfo && (
                <div style={{
                  padding: '0.75rem 1rem',
                  borderRadius: '0.5rem',
                  backgroundColor: 'var(--bg-app)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '0.825rem',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}>
                  <Layers size={16} color="var(--color-purple)" />
                  <span><strong>Complexity:</strong> {analysis.complexityInfo}</span>
                </div>
              )}
            </div>
          ) : (
            <div style={{ margin: 'auto', textAlign: 'center', color: 'var(--text-muted)' }}>
              <Bug size={44} style={{ margin: '0 auto 1rem', color: 'var(--text-muted)', opacity: 0.6 }} />
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>
                No Code Analyzed Yet
              </h4>
              <p style={{ fontSize: '0.875rem', maxWidth: '320px', margin: '0 auto 1.5rem', color: 'var(--text-secondary)' }}>
                Paste a code snippet with errors or click <strong>Load Sample Bug</strong>, then press <strong>Analyze Code</strong>.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* History Drawer Modal */}
      {showHistory && (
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
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)' }}>Previous Debug Sessions</h3>
              <button onClick={() => setShowHistory(false)} className="btn-secondary" style={{ padding: '0.35rem 0.65rem' }}>Close</button>
            </div>

            {sessions.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', textAlign: 'center', margin: 'auto' }}>No sessions saved yet.</p>
            ) : (
              sessions.map((s) => (
                <div key={s.id} onClick={() => loadPreviousSession(s)} style={{
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  border: '1px solid var(--border-subtle)',
                  backgroundColor: 'var(--bg-app)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <span className="badge badge-purple">{s.language.toUpperCase()}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{new Date(s.createdAt).toLocaleDateString()}</span>
                  </div>
                  <h5 style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                    {s.errorType || 'Syntax Review'}
                  </h5>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {s.errorDescription}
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

export default CodeDebugger;
