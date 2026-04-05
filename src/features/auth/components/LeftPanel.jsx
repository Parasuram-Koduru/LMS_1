import { STATS } from '../constants'

export default function LeftPanel() {
  return (
    <div className="auth-left">
      <div className="auth-left__grid" />
      <div className="auth-left__orb-top" />
      <div className="auth-left__orb-bot" />

      {/* Brand */}
      <div className="brand">
        <div className="brand__icon">🚀</div>
        <div className="brand__name">ResoBrand <span style={{color: '#9CC5A1'}}>LMS</span></div>
      </div>

      {/* Hero */}
      <div>
        <div className="left-heading">
          Where <span>knowledge</span><br />takes flight.
        </div>
        <div className="left-sub">
          A next-generation platform built for modern educators
          and ambitious learners. Courses, cohorts, certifications — all in one place.
        </div>
        <div className="stat-row">
          {STATS.map(s => (
            <div key={s.label}>
              <div className="stat__num">{s.num}</div>
              <div className="stat__lbl">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonial */}
      <div className="testimonial">
        <div className="testimonial__text">
          "ResoBrand LMS transformed how our team upskills. The instructor tools
          are leagues ahead of any other platform we've tried."
        </div>
        <div className="testimonial__author">
          <div className="testimonial__avatar">PS</div>
          <div>
            <div className="testimonial__name">Priya Shankar</div>
            <div className="testimonial__role">Head of L&amp;D · TechCorp India</div>
          </div>
        </div>
      </div>
    </div>
  )
}
