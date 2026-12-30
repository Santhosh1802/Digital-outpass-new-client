import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import "./Home.css";

const FEATURES = [
  {
    icon: "pi pi-file-edit",
    title: "Online Outpass Requests",
    description:
      "Students can submit outpass requests digitally with destination, reason, and departure/return timings—no paper forms required.",
  },
  {
    icon: "pi pi-check-circle",
    title: "Instant Warden Approval",
    description:
      "Wardens receive requests in real time, review student details, and approve or reject passes with a single click.",
  },
  {
    icon: "pi pi-qrcode",
    title: "QR Code Gate Verification",
    description:
      "Approved outpasses generate a unique QR code that security personnel scan at the campus gate for fast, tamper-proof verification.",
  },
  {
    icon: "pi pi-history",
    title: "Real-Time Tracking & History",
    description:
      "Students, wardens, and security can view live request statuses and complete exit/entry transaction logs.",
  },
  {
    icon: "pi pi-lock",
    title: "Role-Based Access Control",
    description:
      "Dedicated dashboards and session-authenticated routes for Students, Wardens, Security, and Administrators.",
  },
  {
    icon: "pi pi-envelope",
    title: "Account & Password Recovery",
    description:
      "Built-in forgot-password and secure token-based reset flow so users can recover access anytime.",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "STEP 01",
    title: "Submit Request",
    description:
      "Student logs in and fills out the outpass request form with reason and schedule.",
  },
  {
    step: "STEP 02",
    title: "Warden Review",
    description:
      "Warden inspects the pending request and approves or declines it.",
  },
  {
    step: "STEP 03",
    title: "QR Pass Issued",
    description:
      "Once approved, a digital QR outpass becomes available in the student's dashboard.",
  },
  {
    step: "STEP 04",
    title: "Gate Scan & Log",
    description:
      "Security scans the QR code at the gate to verify and record campus exit/entry.",
  },
];

const ROLES = [
  {
    icon: "pi pi-user",
    title: "Student",
    items: [
      "Request new digital outpasses",
      "Track live approval status",
      "View & present QR outpass at gate",
      "Manage personal & parent profile",
    ],
  },
  {
    icon: "pi pi-check-square",
    title: "Warden",
    items: [
      "Review pending student requests",
      "Approve or reject outpasses",
      "View complete approval history",
      "Manage assigned students",
    ],
  },
  {
    icon: "pi pi-shield",
    title: "Security",
    items: [
      "Scan student QR codes at the gate",
      "Verify active & valid outpasses",
      "Log campus exit and entry times",
      "Inspect gate transaction history",
    ],
  },
  {
    icon: "pi pi-cog",
    title: "Admin",
    items: [
      "Manage student accounts",
      "Manage warden accounts",
      "Manage security personnel",
      "Oversee system-wide operations",
    ],
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <main className="home-container">
        <section className="home-hero">
          <div className="home-hero-badge">
            <i className="pi pi-bolt" />
            <span>Paperless Campus Outpass Management</span>
          </div>
          <h1>Fast, Secure &amp; Digital Campus Outpasses</h1>
          <p>
            Replace manual paper slips with a unified platform connecting
            students, wardens, security personnel, and administrators—complete
            with instant approvals and QR-based gate verification.
          </p>
          <div className="home-hero-actions">
            <Button
              label="Get Started / Login"
              icon="pi pi-sign-in"
              onClick={() => navigate("/login")}
            />
            <Button
              label="View Demo Credentials"
              icon="pi pi-users"
              className="p-button-outlined"
              onClick={() => navigate("/demo")}
            />
          </div>

          <div className="home-stats">
            <div className="home-stat-item">
              <h3>4 Roles</h3>
              <span>Student, Warden, Security, Admin</span>
            </div>
            <div className="home-stat-item">
              <h3>QR Verified</h3>
              <span>Instant Gate Scanning</span>
            </div>
            <div className="home-stat-item">
              <h3>Real-Time</h3>
              <span>Live Approval &amp; Logs</span>
            </div>
            <div className="home-stat-item">
              <h3>100% Digital</h3>
              <span>Zero Paperwork</span>
            </div>
          </div>
        </section>

        <section id="features" className="home-section">
          <div className="home-section-header">
            <h2>Core Features</h2>
            <p>Everything needed to manage campus outpasses end to end</p>
          </div>
          <div className="home-grid-3">
            {FEATURES.map((feature) => (
              <div key={feature.title} className="home-feature-card">
                <div className="home-icon-box">
                  <i className={feature.icon} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="workflow" className="home-section">
          <div className="home-section-header">
            <h2>How It Works</h2>
            <p>A simple 4-step workflow from request to gate verification</p>
          </div>
          <div className="home-grid-4">
            {WORKFLOW_STEPS.map((item) => (
              <div key={item.step} className="home-step-card">
                <span className="home-step-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="roles" className="home-section">
          <div className="home-section-header">
            <h2>System Roles</h2>
            <p>Tailored dashboards and permissions for every user type</p>
          </div>
          <div className="home-grid-4">
            {ROLES.map((role) => (
              <div key={role.title} className="home-feature-card">
                <div className="home-icon-box">
                  <i className={role.icon} />
                </div>
                <h3>{role.title}</h3>
                <ul className="home-role-list">
                  {role.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="home-cta-banner">
          <h2>Ready to try the Digital Outpass System?</h2>
          <p>
            Use the pre-seeded demo accounts to explore Student, Warden,
            Security, and Admin dashboards right away.
          </p>
          <div className="home-hero-actions" style={{ marginBottom: 0 }}>
            <Button
              label="Open Demo Credentials"
              icon="pi pi-users"
              className="p-button-outlined"
              onClick={() => navigate("/demo")}
            />
            <Button
              label="Login Now"
              icon="pi pi-sign-in"
              onClick={() => navigate("/login")}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
