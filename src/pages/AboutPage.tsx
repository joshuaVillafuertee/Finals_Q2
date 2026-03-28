import React from 'react';
import Layout from '../components/Layout';

const AboutPage: React.FC = () => {
  return (
    <Layout>
      <div className="about-page">
        <div className="page-header">
          <h1>About Todo Management System</h1>
        </div>
        
        <div className="about-content">
          <section className="about-section">
            <h2>🎯 Project Overview</h2>
            <p>
              This is a production-grade Todo Management System built as a culminating activity 
              for Phase 2 of the course. It demonstrates full-stack development capabilities 
              using React + TypeScript frontend and .NET Core backend.
            </p>
          </section>

          <section className="about-section">
            <h2>🏗️ Architecture</h2>
            <div className="architecture-grid">
              <div className="arch-card">
                <h3>Frontend (Finals_Q2)</h3>
                <ul>
                  <li>React 18 with TypeScript</li>
                  <li>Vite build tool</li>
                  <li>React Router for navigation</li>
                  <li>Context API for state management</li>
                  <li>React Hook Form for forms</li>
                  <li>Axios for API communication</li>
                </ul>
              </div>
              <div className="arch-card">
                <h3>Backend (Finals_Q1)</h3>
                <ul>
                  <li>.NET 8.0 Web API</li>
                  <li>In-memory data storage</li>
                  <li>CORS configuration</li>
                  <li>RESTful API endpoints</li>
                  <li>Blockchain-style immutability</li>
                  <li>Focus-Flow constraints</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>⚡ Bonus Features</h2>
            <div className="features-grid">
              <div className="feature-card">
                <h3>🎯 Focus-Flow Constraints</h3>
                <ul>
                  <li>Maximum 5 active tasks</li>
                  <li>Sequential integrity (FIFO)</li>
                  <li>15-second auto-archive</li>
                </ul>
              </div>
              <div className="feature-card">
                <h3>🔗 Blockchain Immutability</h3>
                <ul>
                  <li>SHA-256 hashing</li>
                  <li>Chain verification</li>
                  <li>Tamper detection</li>
                  <li>Automatic recalculation</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>🛠️ Technical Implementation</h2>
            <p>
              This application follows modern React patterns with immutable state updates, 
              proper error handling, and responsive design. The backend implements 
              enterprise-grade validation and security features including blockchain-style 
              data integrity verification.
            </p>
          </section>

          <section className="about-section">
            <h2>📚 Technologies Used</h2>
            <div className="tech-list">
              <span className="tech-badge">React</span>
              <span className="tech-badge">TypeScript</span>
              <span className="tech-badge">Vite</span>
              <span className="tech-badge">React Router</span>
              <span className="tech-badge">React Hook Form</span>
              <span className="tech-badge">.NET Core</span>
              <span className="tech-badge">C#</span>
              <span className="tech-badge">SHA-256</span>
            </div>
          </section>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
