import React from "react";

export default function TeamDetails() {
  return (
    <div className="team-page">
      <div className="team-card">
        <div className="project-badge">Capstone Project</div>

        <h1 className="project-title">
          AI-Assisted IoT Smart Whiteboard System
          <span className="project-sub">
            for Real-Time Capture and Cloud Digitization
          </span>
        </h1>

        <div className="team-section">
          <h2 className="team-heading">👨‍💻 Team Details</h2>
          <p className="team-subtext">
            Final year student team working on smart classroom automation and
            AI-powered content digitization.
          </p>

          <div className="team-grid">
            <div className="member-card">
              <div className="member-name">P PRAKASH VARMA</div>
              <div className="member-id">Roll No: 99220040685</div>
              <span className="member-tag">Team Lead</span>
            </div>

            <div className="member-card">
              <div className="member-name">SK KALESHA</div>
              <div className="member-id">Roll No: 99220040729</div>
              <span className="member-tag">IoT & Hardware</span>
            </div>

            <div className="member-card">
              <div className="member-name">N GANGADHAR</div>
              <div className="member-id">Roll No: 99220040651</div>
              <span className="member-tag">Backend & Cloud</span>
            </div>

            <div className="member-card">
              <div className="member-name">N CHARAN</div>
              <div className="member-id">Roll No: 99220040667</div>
              <span className="member-tag">AI & Frontend</span>
            </div>
          </div>
        </div>

        <div className="project-footer">
          <span>Department of Computer Science & Engineering</span>
          <span className="dot">•</span>
          <span>Academic Year 2025 – 2026</span>
        </div>
      </div>
    </div>
  );
}
