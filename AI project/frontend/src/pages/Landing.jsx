import React from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Sparkles,
  BotMessageSquare,
  Bug,
  BookOpen,
  LineChart,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Terminal,
  Cpu
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { useTheme } from '../context/ThemeContext';

const Landing = () => {
  const { isDark } = useTheme();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar isLanding={true} />

      {/* Hero Section */}
      <section style={{
        padding: '5rem 1.5rem 4rem',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%',
        textAlign: 'center',
        position: 'relative'
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.35rem 1rem',
          borderRadius: '9999px',
          background: 'var(--color-purple-light)',
          color: 'var(--color-purple)',
          fontSize: '0.85rem',
          fontWeight: 600,
          marginBottom: '1.5rem'
        }}>
          <Sparkles size={16} />
          <span>Next-Gen Technical Interview Platform</span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 900,
          lineHeight: 1.15,
          letterSpacing: '-0.03em',
          maxWidth: '900px',
          margin: '0 auto 1.5rem',
          color: 'var(--text-primary)'
        }}>
          Master Coding. Ace Your <span style={{
            background: 'linear-gradient(135deg, var(--color-purple) 0%, var(--color-blue) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Technical Interviews.</span>
        </h1>

        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          color: 'var(--text-secondary)',
          maxWidth: '680px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.6
        }}>
          Your AI-powered companion for coding practice, technical interview preparation, and intelligent code debugging. Built for ambitious developers, fresh graduates, and job seekers.
        </p>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
          marginBottom: '3.5rem'
        }}>
          <Link to="/register" className="btn-primary" style={{ padding: '0.85rem 2rem', fontSize: '1rem' }}>
            <span>Start Learning Free</span>
            <ArrowRight size={18} />
          </Link>
          <a href="#features" className="btn-secondary" style={{ padding: '0.85rem 1.85rem', fontSize: '1rem' }}>
            Explore Features
          </a>
        </div>

        {/* Hero Interactive Code Visual */}
        <div style={{
          maxWidth: '850px',
          margin: '0 auto',
          background: isDark ? '#111827' : '#1E293B',
          borderRadius: '1rem',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid var(--border-subtle)',
          overflow: 'hidden',
          textAlign: 'left'
        }}>
          <div style={{
            padding: '0.75rem 1.25rem',
            background: 'rgba(0,0,0,0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255,255,255,0.08)'
          }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#EF4444' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#F59E0B' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#10B981' }} />
            </div>
            <div style={{ fontSize: '0.8rem', color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>
              Solution.java — CodeCoach AI Live Debugger
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#10B981' }}>
              <Zap size={14} />
              <span>AI Engine Active</span>
            </div>
          </div>

          <div style={{ padding: '1.5rem', fontFamily: 'var(--font-mono)', fontSize: '0.875rem', lineHeight: 1.6, color: '#E2E8F0', overflowX: 'auto' }}>
            <p><span style={{ color: '#818CF8' }}>public class</span> <span style={{ color: '#FCD34D' }}>Solution</span> &#123;</p>
            <p style={{ paddingLeft: '1.5rem' }}><span style={{ color: '#818CF8' }}>public static boolean</span> <span style={{ color: '#38BDF8' }}>isPalindrome</span>(<span style={{ color: '#818CF8' }}>int</span> x) &#123;</p>
            <p style={{ paddingLeft: '3rem', color: '#6EE7B7' }}>// CodeCoach AI verified: O(log10 n) Time | O(1) Space</p>
            <p style={{ paddingLeft: '3rem' }}><span style={{ color: '#F472B6' }}>if</span> (x &lt; 0 || (x % 10 == 0 &amp;&amp; x != 0)) <span style={{ color: '#F472B6' }}>return false</span>;</p>
            <p style={{ paddingLeft: '3rem' }}><span style={{ color: '#818CF8' }}>int</span> reversed = 0;</p>
            <p style={{ paddingLeft: '3rem' }}><span style={{ color: '#F472B6' }}>while</span> (x &gt; reversed) &#123;</p>
            <p style={{ paddingLeft: '4.5rem' }}>reversed = reversed * 10 + x % 10;</p>
            <p style={{ paddingLeft: '4.5rem' }}>x /= 10;</p>
            <p style={{ paddingLeft: '3rem' }}>&#125;</p>
            <p style={{ paddingLeft: '3rem' }}><span style={{ color: '#F472B6' }}>return</span> x == reversed || x == reversed / 10;</p>
            <p style={{ paddingLeft: '1.5rem' }}>&#125;</p>
            <p>&#125;</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{
        padding: '5rem 1.5rem',
        backgroundColor: 'var(--bg-card)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--color-purple)',
            fontWeight: 700,
            fontSize: '0.875rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            marginBottom: '0.75rem'
          }}>
            Powerful Capabilities
          </div>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1rem', letterSpacing: '-0.02em' }}>
            Everything You Need to Crack Top Tech Interviews
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 3.5rem' }}>
            A unified suite crafted to elevate your problem-solving, code cleanliness, and technical communication.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
            textAlign: 'left'
          }}>
            {/* Feature 1 */}
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'var(--color-purple-light)',
                color: 'var(--color-purple)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <BookOpen size={26} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                Smart Interview Preparation
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                Curated question banks across Core Java, OOP, Advanced Java (Collections, Streams), Spring Boot, MySQL, and Frontend React with explanations, code examples, and insider interview tips.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'var(--color-blue-light)',
                color: 'var(--color-blue)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Bug size={26} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                AI Code Debugger
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                Analyze syntax errors, subtle logic flaws, and runtime anomalies in Java, Python, JavaScript, and SQL. Provides corrected snippets, line-by-line breakdowns, and complexity estimates.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'var(--color-success-bg)',
                color: 'var(--color-success)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <Code2 size={26} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                Interactive Coding Practice
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                Solve 15 essential interview algorithm problems directly in the integrated Monaco Code Editor with automated test cases, hints, sample runs, and submission tracking.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'var(--color-purple-light)',
                color: 'var(--color-purple)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <BotMessageSquare size={26} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                AI Mock Interviews
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                Simulate realistic Technical, HR, and Mixed interview sessions. Get scored out of 100 with comprehensive feedback on missing concepts, strengths, and areas to polish.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'var(--color-warning-bg)',
                color: 'var(--color-warning)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <LineChart size={26} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                Performance Analytics
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                Track questions completed, coding challenges solved, mock interview trends, and weekly study consistency with intuitive, theme-adaptive charts calculated from actual database records.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                background: 'var(--color-blue-light)',
                color: 'var(--color-blue)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem'
              }}>
                <ShieldCheck size={26} />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                Deterministic Fallbacks & Security
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', lineHeight: 1.6 }}>
                Engineered with JWT session security, BCrypt password hashing, and smart deterministic fallback engines when external AI APIs are unconfigured or rate-limited.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" style={{ padding: '5rem 1.5rem', maxWidth: '1200px', margin: '0 auto', width: '100%', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.4rem',
          color: 'var(--color-purple)',
          fontWeight: 700,
          fontSize: '0.875rem',
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          marginBottom: '0.75rem'
        }}>
          Simple 3-Step Journey
        </div>
        <h2 style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '3rem', letterSpacing: '-0.02em' }}>
          How CodeCoach AI Accelerates Your Prep
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'var(--color-purple)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem'
            }}>1</div>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Practice Core Concepts
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Select your focus: Java, Spring Boot, SQL, or React. Tackle beginner to advanced questions with clear mental models.
            </p>
          </div>

          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'var(--color-blue)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem'
            }}>2</div>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Code & Debug
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Solve algorithmic problems in the Monaco Editor. Use the AI debugger to instantly inspect bugs and learn optimal patterns.
            </p>
          </div>

          <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'var(--color-success)',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem'
            }}>3</div>
            <h4 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Mock Interview & Refine
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Attend realistic AI-evaluated mock rounds. Review diagnostic scores, eliminate knowledge gaps, and crack the real interview.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" style={{
        marginTop: 'auto',
        backgroundColor: 'var(--bg-card)',
        borderTop: '1px solid var(--border-subtle)',
        padding: '3rem 1.5rem 2rem'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.5rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, var(--color-purple) 0%, var(--color-blue) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
            }}>
              <Code2 size={18} />
            </div>
            <div>
              <p style={{ fontWeight: 800, fontSize: '1.05rem', color: 'var(--text-primary)' }}>
                CodeCoach <span style={{ color: 'var(--color-purple)' }}>AI</span>
              </p>
              <p style={{ fontSize: '0.775rem', color: 'var(--text-muted)' }}>
                Practice Smarter. Code Better. Crack Interviews.
              </p>
            </div>
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            &copy; {new Date().getFullYear()} CodeCoach AI. Full Stack Engineering Coach Platform.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
