import React from 'react';
import { Link } from 'react-router-dom';

const CourseCard = ({ course }) => (
  <Link to={`/course/${course._id}`} style={{ textDecoration: 'none' }}>
    <div className="card" style={{
      overflow: 'hidden',
      transition: 'border-color 0.2s',
      height: '100%',
    }}
      onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--text-muted)'}
      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      <div style={{
        height: 160,
        background: 'linear-gradient(135deg, #1A1A1A, #0A0A0A)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-muted)',
        fontSize: '0.85rem',
        overflow: 'hidden',
      }}>
        {course.thumbnail ? (
          <img src={course.thumbnail} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <span>{course.category || 'Course'}</span>
        )}
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
          {course.level && (
            <span style={{
              fontSize: '0.7rem', fontWeight: 600, padding: '2px 8px',
              borderRadius: 4, background: 'var(--border)', color: 'var(--text-secondary)',
            }}>
              {course.level}
            </span>
          )}
          {course.category && (
            <span style={{
              fontSize: '0.7rem', fontWeight: 600, padding: '2px 8px',
              borderRadius: 4, background: 'var(--border)', color: 'var(--text-secondary)',
            }}>
              {course.category}
            </span>
          )}
        </div>
        <h3 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '1rem',
          fontWeight: 600,
          marginBottom: 8,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {course.title}
        </h3>
        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '0.82rem',
          marginBottom: 12,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {course.description}
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          <span>{course.instructor?.name || 'Unknown'}</span>
          <div style={{ display: 'flex', gap: 12 }}>
            <span>{course.lessons?.length || 0} lessons</span>
            <span>{course.viewCount || 0} views</span>
          </div>
        </div>
      </div>
    </div>
  </Link>
);

export default CourseCard;
