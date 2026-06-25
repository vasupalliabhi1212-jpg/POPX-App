import React from 'react';

export default function Landing({ navigate }) {
  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        padding: '40px 24px 48px',
      }}
    >
      <h1
        style={{
          fontSize: 28,
          fontWeight: 600,
          color: '#1F2937',
          marginBottom: 12,
        }}
      >
        Welcome to PopX
      </h1>

      <p
        style={{
          fontSize: 17,
          color: '#6B7280',
          lineHeight: 1.5,
          marginBottom: 40,
        }}
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>

      <button
        onClick={() => navigate('signup')}
        style={{
          width: '100%',
          padding: '16px',
          marginBottom: '16px',
          background: '#3B82F6',
          color: '#FFFFFF',
          border: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: 500,
          fontFamily: 'Rubik, sans-serif',
          cursor: 'pointer',
          boxShadow: '0 2px 6px rgba(59,130,246,0.2)',
          transition: '0.2s ease',
        }}
      >
        Create Account
      </button>

      <button
        onClick={() => navigate('login')}
        style={{
          width: '100%',
          padding: '16px',
          background: '#DBEAFE',
          color: '#1E40AF',
          border: '1px solid #BFDBFE',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: 500,
          fontFamily: 'Rubik, sans-serif',
          cursor: 'pointer',
          transition: '0.2s ease',
        }}
      >
        Already Registered? Login
      </button>
    </div>
  );
}