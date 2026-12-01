import React, { useEffect, useState } from 'react';
import {
  LineChart as RechartsLineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from 'recharts';
import {
  Award,
  CheckCircle,
  HelpCircle,
  Code2,
  BotMessageSquare,
  TrendingUp,
  Calendar,
  Layers
} from 'lucide-react';
import api from '../services/api';
import StatCard from '../components/StatCard';
import Loader from '../components/Loader';
import { useTheme } from '../context/ThemeContext';

const Progress = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isDark } = useTheme();

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const res = await api.get('/progress');
        setData(res.data);
      } catch (err) {
        console.error('Error fetching progress:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  if (loading) {
    return <Loader text="Computing progress metrics..." />;
  }

  const chartStroke = isDark ? '#334155' : '#E2E8F0';
  const chartText = isDark ? '#94A3B8' : '#64748B';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }} className="animate-fade-in">
      {/* 5 Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
        <StatCard
          title="Questions Attempted"
          value={data?.totalQuestionsAttempted || 0}
          subtitle="Questions opened & studied"
          icon={HelpCircle}
          color="blue"
        />
        <StatCard
          title="Questions Completed"
          value={data?.questionsCompleted || 0}
          subtitle="Concepts marked completed"
          icon={CheckCircle}
          color="purple"
        />
        <StatCard
          title="Problems Solved"
          value={data?.codingProblemsSolved || 0}
          subtitle="Accepted test cases"
          icon={Code2}
          color="green"
        />
        <StatCard
          title="Mock Interviews"
          value={data?.mockInterviewsAttended || 0}
          subtitle="Simulated sessions"
          icon={BotMessageSquare}
          color="amber"
        />
        <StatCard
          title="Average Score"
          value={`${data?.averageInterviewScore || 0}%`}
          subtitle="Mock evaluation rating"
          icon={Award}
          color="purple"
        />
      </div>

      {/* Charts Section: Weekly and Monthly Progress */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.5rem' }}>
        {/* Weekly Trend */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                7-Day Study Cadence
              </h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                Daily activity actions & milestones
              </p>
            </div>
            <span className="badge badge-purple">Daily Activity</span>
          </div>

          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.weeklyProgress || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartStroke} vertical={false} />
                <XAxis dataKey="day" stroke={chartText} fontSize={12} tickLine={false} />
                <YAxis stroke={chartText} fontSize={12} allowDecimals={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                    borderColor: isDark ? '#334155' : '#E2E8F0',
                    borderRadius: '8px',
                    color: isDark ? '#F8FAFC' : '#0F172A',
                  }}
                />
                <Bar dataKey="tasksCompleted" fill="var(--color-purple)" radius={[4, 4, 0, 0]} name="Actions" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Trend */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Monthly Study Progression
              </h3>
              <p style={{ fontSize: '0.825rem', color: 'var(--text-muted)' }}>
                Aggregated 4-week task completion volume
              </p>
            </div>
            <span className="badge badge-blue">4 Weeks</span>
          </div>

          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <RechartsLineChart data={data?.monthlyProgress || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={chartStroke} vertical={false} />
                <XAxis dataKey="week" stroke={chartText} fontSize={12} tickLine={false} />
                <YAxis stroke={chartText} fontSize={12} allowDecimals={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                    borderColor: isDark ? '#334155' : '#E2E8F0',
                    borderRadius: '8px',
                    color: isDark ? '#F8FAFC' : '#0F172A',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="tasksCompleted"
                  stroke="var(--color-blue)"
                  strokeWidth={3}
                  dot={{ r: 5, fill: 'var(--color-blue)' }}
                  name="Completed"
                />
              </RechartsLineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Subject-Wise Mastery Bars */}
      <div className="card">
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '1.5rem' }}>
          Category-by-Category Preparation Progress
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {data?.subjectWisePerformance?.map((sub) => (
            <div key={sub.category} style={{
              padding: '1.25rem',
              borderRadius: '0.65rem',
              backgroundColor: 'var(--bg-app)',
              border: '1px solid var(--border-subtle)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.925rem' }}>
                  {sub.category?.replace('_', ' ')}
                </span>
                <span style={{ color: 'var(--color-purple)', fontWeight: 700, fontSize: '0.925rem' }}>
                  {sub.percentage}%
                </span>
              </div>
              <div style={{ height: '8px', borderRadius: '4px', backgroundColor: 'var(--border-subtle)', overflow: 'hidden', marginBottom: '0.5rem' }}>
                <div style={{
                  width: `${Math.min(sub.percentage, 100)}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--color-purple) 0%, var(--color-blue) 100%)',
                  borderRadius: '4px',
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.775rem', color: 'var(--text-muted)' }}>
                <span>Solved: {sub.completed}</span>
                <span>Total: {sub.total} Questions</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Progress;
