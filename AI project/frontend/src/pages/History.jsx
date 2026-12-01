import React, { useEffect, useState } from 'react';
import {
  History as HistoryIcon,
  Code2,
  Bug,
  BotMessageSquare,
  CheckCircle,
  Activity,
  Calendar,
  Clock
} from 'lucide-react';
import api from '../services/api';
import Loader from '../components/Loader';

const History = () => {
  const [history, setHistory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('coding'); // 'coding', 'debugging', 'interviews', 'questions', 'activities'

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const res = await api.get('/history');
      setHistory(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader text="Loading session audit history..." />;
  }

  const tabs = [
    { id: 'coding', label: `Coding Submissions (${history?.codingSubmissions?.length || 0})`, icon: Code2 },
    { id: 'debugging', label: `Debug Sessions (${history?.debuggingSessions?.length || 0})`, icon: Bug },
    { id: 'interviews', label: `Mock Rounds (${history?.mockInterviews?.length || 0})`, icon: BotMessageSquare },
    { id: 'questions', label: `Mastered Concepts (${history?.completedQuestions?.length || 0})`, icon: CheckCircle },
    { id: 'activities', label: `Audit Log (${history?.learningActivities?.length || 0})`, icon: Activity },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="animate-fade-in">
      {/* Header and Filter Tabs */}
      <div className="card" style={{ padding: '1.25rem 1.5rem' }}>
        <div style={{ marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
            Activity & Session History
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Comprehensive log of all code submissions, debugging diagnostics, and mock interviews
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.5rem 0.85rem',
                  borderRadius: '6px',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--color-purple)' : 'var(--border-subtle)',
                  backgroundColor: isActive ? 'var(--color-purple)' : 'transparent',
                  color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                  transition: 'all 0.2s ease',
                }}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: Coding Submissions */}
      {activeTab === 'coding' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {history?.codingSubmissions?.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              No coding submissions logged yet.
            </div>
          ) : (
            history.codingSubmissions.map((sub) => (
              <div key={sub.id} className="card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <span className={`badge ${sub.status === 'ACCEPTED' ? 'badge-success' : 'badge-danger'}`}>
                      {sub.status}
                    </span>
                    <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                      Problem #{sub.problem?.id} - {sub.problem?.title}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.775rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={13} />
                    <span>{new Date(sub.createdAt).toLocaleString()}</span>
                  </div>
                </div>

                <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  Passed: {sub.passedTestCases} / {sub.totalTestCases} cases &bull; Exec Time: {sub.executionTimeMs} ms
                </div>

                <pre style={{
                  padding: '0.75rem',
                  borderRadius: '0.45rem',
                  backgroundColor: 'var(--bg-code)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.775rem',
                  color: 'var(--text-primary)',
                  maxHeight: '120px',
                  overflowY: 'auto'
                }}>
                  <code>{sub.code}</code>
                </pre>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 2: Debugging Sessions */}
      {activeTab === 'debugging' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {history?.debuggingSessions?.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              No debugging sessions recorded yet.
            </div>
          ) : (
            history.debuggingSessions.map((ds) => (
              <div key={ds.id} className="card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <span className="badge badge-purple">{ds.language?.toUpperCase()}</span>
                    <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                      {ds.errorType}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>
                    {new Date(ds.createdAt).toLocaleString()}
                  </span>
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
                  {ds.errorDescription}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Input Code</span>
                    <pre style={{ padding: '0.65rem', borderRadius: '0.4rem', backgroundColor: 'var(--bg-code)', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', maxHeight: '100px', overflowY: 'auto' }}>
                      {ds.originalCode}
                    </pre>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-success)' }}>Corrected Solution</span>
                    <pre style={{ padding: '0.65rem', borderRadius: '0.4rem', backgroundColor: 'var(--bg-code)', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', maxHeight: '100px', overflowY: 'auto' }}>
                      {ds.correctedCode}
                    </pre>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Mock Interviews */}
      {activeTab === 'interviews' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {history?.mockInterviews?.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              No mock interviews attended yet.
            </div>
          ) : (
            history.mockInterviews.map((mi) => (
              <div key={mi.id} className="card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <span className="badge badge-purple">{mi.interviewType}</span>
                    <span className="badge badge-blue">{mi.technology}</span>
                    <span className="badge badge-warning">{mi.difficulty}</span>
                  </div>
                  <span className={`badge ${mi.overallScore >= 70 ? 'badge-success' : 'badge-warning'}`}>
                    Score: {mi.overallScore}/100
                  </span>
                </div>

                <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                  {mi.technology} Mock Session ({mi.completedQuestions}/{mi.totalQuestions} Questions)
                </h4>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Strengths: {mi.strengths}
                </p>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                  Conducted on {new Date(mi.startedAt).toLocaleString()}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 4: Mastered Concepts */}
      {activeTab === 'questions' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {history?.completedQuestions?.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              No interview questions marked as completed yet.
            </div>
          ) : (
            history.completedQuestions.map((cq, i) => (
              <div key={i} className="card" style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <CheckCircle size={18} color="var(--color-success)" />
                  <div>
                    <h5 style={{ fontSize: '0.925rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {cq.title}
                    </h5>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {cq.category?.replace('_', ' ')} &bull; {cq.difficulty}
                    </span>
                  </div>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {new Date(cq.completedAt).toLocaleDateString()}
                </span>
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 5: Audit Log */}
      {activeTab === 'activities' && (
        <div className="card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {history?.learningActivities?.length === 0 ? (
              <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>No activities logged.</p>
            ) : (
              history.learningActivities.map((act) => (
                <div key={act.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.65rem' }}>
                  <div>
                    <span className="badge badge-purple" style={{ marginRight: '0.5rem' }}>{act.activityType}</span>
                    <span style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>{act.description}</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {new Date(act.createdAt).toLocaleString()}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default History;
