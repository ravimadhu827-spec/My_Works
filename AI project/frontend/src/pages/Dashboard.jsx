import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HelpCircle,
  CheckCircle,
  Code2,
  BotMessageSquare,
  Award,
  ArrowRight,
  TrendingUp,
  Clock,
  Sparkles,
  BookOpen,
  ChevronRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import api from '../services/api';
import StatCard from '../components/StatCard';
import Loader from '../components/Loader';
import { useTheme } from '../context/ThemeContext';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isDark } = useTheme();

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/dashboard');
        setData(res.data);
      } catch (err) {
        console.error('Error loading dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <Loader text="Loading personalized dashboard..." />;
  }

  const stats = data?.stats || {
    totalQuestionsAttempted: 0,
    questionsCompleted: 0,
    codingProblemsSolved: 0,
    mockInterviewsCompleted: 0,
    overallPerformance: 0
  };

  const chartStroke = isDark ? '#334155' : '#E2E8F0';
  const chartText = isDark ? '#94A3B8' : '#64748B';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }} className="animate-fade-in">
      {/* Welcome Banner */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(37, 99, 235, 0.08) 100%)',
        borderColor: 'rgba(124, 58, 237, 0.2)',
        padding: '2rem',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1.5rem',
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
            <Sparkles size={13} />
            <span>Target: {data?.learningGoal || 'Full Stack Placement'}</span>
          </div>
          <h2 style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: '0.35rem' }}>
            Welcome back, {data?.userName || 'Developer'}!
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Ready to sharpen your algorithms, review architectural patterns, and level up your interview game?
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
          <Link to="/coding-practice" className="btn-primary" style={{ padding: '0.75rem 1.35rem' }}>
            <Code2 size={18} />
            <span>Practice Code</span>
          </Link>
          <Link to="/mock-interview" className="btn-secondary" style={{ padding: '0.75rem 1.35rem' }}>
            <BotMessageSquare size={18} />
            <span>AI Mock Round</span>
          </Link>
        </div>
      </div>

      {/* 5 Statistics Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1.25rem'
      }}>
        <StatCard
          title="Questions Attempted"
          value={stats.totalQuestionsAttempted}
          subtitle="Total items viewed"
          icon={HelpCircle}
          color="blue"
        />
        <StatCard
          title="Questions Completed"
          value={stats.questionsCompleted}
          subtitle="Marked as mastered"
          icon={CheckCircle}
          color="purple"
        />
        <StatCard
          title="Problems Solved"
          value={stats.codingProblemsSolved}
          subtitle="Accepted submissions"
          icon={Code2}
          color="green"
        />
        <StatCard
          title="Mock Interviews"
          value={stats.mockInterviewsCompleted}
          subtitle="Completed sessions"
          icon={BotMessageSquare}
          color="amber"
        />
        <StatCard
          title="Overall Performance"
          value={`${stats.overallPerformance}%`}
          subtitle="Average diagnostic score"
          icon={Award}
          color="purple"
        />
      </div>

      {/* Mid Section: Weekly Activity Chart & Subject-wise Performance */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.5rem' }}>
        {/* Weekly Activity Chart */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Weekly Learning Activity
              </h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                Actual user submissions, interviews, and study sessions
              </p>
            </div>
            <span className="badge badge-purple">Last 7 Days</span>
          </div>

          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.weeklyActivity || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartStroke} vertical={false} />
                <XAxis dataKey="day" stroke={chartText} fontSize={12} tickLine={false} />
                <YAxis stroke={chartText} fontSize={12} allowDecimals={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                    borderColor: isDark ? '#334155' : '#E2E8F0',
                    borderRadius: '8px',
                    color: isDark ? '#F8FAFC' : '#0F172A',
                    boxShadow: 'var(--shadow-md)',
                  }}
                />
                <Bar dataKey="actions" fill="var(--color-purple)" radius={[4, 4, 0, 0]} name="Actions" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Subject-wise Performance */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Subject-wise Mastery
              </h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                Track progress across core topics
              </p>
            </div>
            <Link to="/interview-prep" style={{ fontSize: '0.825rem', fontWeight: 600, color: 'var(--color-purple)' }}>
              View All
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {data?.subjectPerformance?.map((sub) => (
              <div key={sub.subject}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', marginBottom: '0.35rem' }}>
                  <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{sub.subject}</span>
                  <span style={{ color: 'var(--text-muted)' }}>{sub.completed} / {sub.total} ({sub.percentage}%)</span>
                </div>
                <div style={{
                  height: '8px',
                  borderRadius: '4px',
                  backgroundColor: 'var(--bg-app)',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${Math.min(sub.percentage, 100)}%`,
                    height: '100%',
                    borderRadius: '4px',
                    background: 'linear-gradient(90deg, var(--color-purple) 0%, var(--color-blue) 100%)',
                    transition: 'width 0.4s ease'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lower Section: Daily Challenge, Continue Learning, Recent Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {/* Daily Coding Challenge */}
        {data?.dailyChallenge && (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                <span className="badge badge-purple">Daily Challenge</span>
                <span className="badge badge-blue">{data.dailyChallenge.difficulty}</span>
              </div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                {data.dailyChallenge.title}
              </h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                {data.dailyChallenge.description?.substring(0, 140)}...
              </p>
            </div>
            <Link
              to={`/coding-practice`}
              className="btn-primary"
              style={{ width: '100%', padding: '0.65rem' }}
            >
              Solve Problem Now
              <ArrowRight size={16} />
            </Link>
          </div>
        )}

        {/* Continue Learning */}
        {data?.continueQuestion && (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                <span className="badge badge-blue">Continue Prep</span>
                <span className="badge badge-warning">{data.continueQuestion.difficulty}</span>
              </div>
              <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                {data.continueQuestion.title}
              </h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                {data.continueQuestion.questionText?.substring(0, 140)}...
              </p>
            </div>
            <Link
              to="/interview-prep"
              className="btn-secondary"
              style={{ width: '100%', padding: '0.65rem', justifyContent: 'center' }}
            >
              Review Concept
              <ChevronRight size={16} />
            </Link>
          </div>
        )}

        {/* Recent Activities */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Recent Activity
            </h4>
            <Link to="/history" style={{ fontSize: '0.8rem', color: 'var(--color-purple)', fontWeight: 600 }}>
              Full Log
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {data?.recentActivities && data.recentActivities.length > 0 ? (
              data.recentActivities.map((act) => (
                <div key={act.id} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.65rem',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid var(--border-subtle)'
                }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--color-purple)',
                    marginTop: '6px',
                    flexShrink: 0
                  }} />
                  <div>
                    <p style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                      {act.description}
                    </p>
                    <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>
                      {new Date(act.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center', padding: '1rem 0' }}>
                No recent activity yet. Start by answering a question or solving an algorithmic challenge!
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
