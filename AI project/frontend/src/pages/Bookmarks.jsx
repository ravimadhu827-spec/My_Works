import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bookmark, Trash2, ArrowUpRight, BookOpen, Code2, HelpCircle } from 'lucide-react';
import api from '../services/api';
import Loader from '../components/Loader';

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ALL'); // 'ALL', 'QUESTION', 'PROBLEM'
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    try {
      setLoading(true);
      const res = await api.get('/bookmarks');
      setBookmarks(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (bookmarkId) => {
    try {
      await api.delete(`/bookmarks/${bookmarkId}`);
      setBookmarks(prev => prev.filter(b => b.bookmarkId !== bookmarkId));
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = bookmarks.filter(b => {
    if (activeTab === 'ALL') return true;
    return b.itemType === activeTab;
  });

  if (loading) {
    return <Loader text="Retrieving bookmarked questions and problems..." />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} className="animate-fade-in">
      {/* Header and Filter Tabs */}
      <div className="card" style={{
        padding: '1.25rem 1.5rem',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '1rem',
      }}>
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
            Saved Bookmarks ({bookmarks.length})
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
            Quick access to saved interview questions and algorithmic coding problems
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {[
            { id: 'ALL', label: 'All Items' },
            { id: 'QUESTION', label: 'Questions' },
            { id: 'PROBLEM', label: 'Coding Problems' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '0.45rem 0.85rem',
                borderRadius: '6px',
                fontSize: '0.85rem',
                fontWeight: 600,
                border: '1px solid',
                borderColor: activeTab === tab.id ? 'var(--color-purple)' : 'var(--border-subtle)',
                backgroundColor: activeTab === tab.id ? 'var(--color-purple)' : 'transparent',
                color: activeTab === tab.id ? '#FFFFFF' : 'var(--text-secondary)',
                transition: 'all 0.2s ease',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem 1.5rem' }}>
          <Bookmark size={44} style={{ margin: '0 auto 1rem', color: 'var(--text-muted)' }} />
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
            No Bookmarks in this view
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '400px', margin: '0 auto 1.5rem' }}>
            You can bookmark important questions in the Interview Prep module or problems in Coding Practice.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <Link to="/interview-prep" className="btn-primary" style={{ fontSize: '0.85rem' }}>
              <BookOpen size={16} />
              <span>Explore Questions</span>
            </Link>
            <Link to="/coding-practice" className="btn-secondary" style={{ fontSize: '0.85rem' }}>
              <Code2 size={16} />
              <span>Browse Problems</span>
            </Link>
          </div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {filtered.map((item) => (
            <div key={item.bookmarkId} className="card" style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '1.5rem',
              gap: '1rem',
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span className={`badge ${item.itemType === 'QUESTION' ? 'badge-purple' : 'badge-blue'}`}>
                    {item.itemType === 'QUESTION' ? 'Interview Concept' : 'Algorithmic Problem'}
                  </span>
                  {item.difficulty && (
                    <span className="badge badge-warning">{item.difficulty}</span>
                  )}
                </div>

                <h4 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  {item.title}
                </h4>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, maxHeight: '60px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {item.snippet}
                </p>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: '0.85rem',
              }}>
                <button
                  onClick={() => handleRemove(item.bookmarkId)}
                  title="Remove Bookmark"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    color: 'var(--color-danger)',
                    fontSize: '0.825rem',
                    fontWeight: 600,
                  }}
                >
                  <Trash2 size={15} />
                  <span>Remove</span>
                </button>

                {item.itemType === 'QUESTION' ? (
                  <Link
                    to="/interview-prep"
                    className="btn-secondary"
                    style={{ padding: '0.45rem 0.85rem', fontSize: '0.825rem' }}
                  >
                    <span>Open Question</span>
                    <ArrowUpRight size={14} />
                  </Link>
                ) : (
                  <Link
                    to="/coding-practice"
                    className="btn-primary"
                    style={{ padding: '0.45rem 0.85rem', fontSize: '0.825rem' }}
                  >
                    <span>Solve in Editor</span>
                    <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookmarks;
