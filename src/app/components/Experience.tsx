"use client";
import { motion } from "framer-motion";
import { Briefcase, TrendingUp, ShieldCheck, Zap } from "lucide-react";

const experiences = [
  {
    role: "Senior Data Analyst",
    company: "Insight Matrix Solutions",
    period: "2021 - Present",
    color: "var(--ms-blue)",
    badge: "badge-azure",
    desc: "Lead the BI transformation for retail clients, reducing manual reporting hours by 60% through Power BI automation.",
    achievements: [
      { text: "Deployed 50+ real-time dashboards for C-suite.", icon: <TrendingUp size={14} /> },
      { text: "Optimized SQL queries reducing data load times by 40%.", icon: <Zap size={14} /> },
      { text: "Mentored team of 4 on DAX best practices.", icon: <ShieldCheck size={14} /> }
    ]
  },
  {
    role: "Data Analyst",
    company: "Global Tech Systems",
    period: "2018 - 2021",
    color: "var(--sql-orange)",
    badge: "badge-sql",
    desc: "Managed end-to-end data pipelines for supply chain operations using SQL Server and advanced Excel models.",
    achievements: [
      { text: "Automated inventory tracking saving $200k annually.", icon: <Zap size={14} /> },
      { text: "Led data analysis resulting in 15% revenue growth.", icon: <TrendingUp size={14} /> },
      { text: "Maintained 99.9% accuracy in financial reporting.", icon: <ShieldCheck size={14} /> }
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-5 bg-dot-grid">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h6 className="text-primary fw-bold text-uppercase ls-widest mb-2">Track Record</h6>
          <h2 className="display-4 fw-black text-gradient">Professional Trajectory</h2>
          <p className="text-muted small">A timeline of strategic impact and technical evolution.</p>
        </div>

        <div className="position-relative">
          {/* Vertical Timeline Line */}
          <div className="timeline-line d-none d-md-block" style={{ backgroundColor: 'var(--ms-border)', opacity: 0.5 }}></div>

          <div className="row g-5">
            {experiences.map((exp, index) => (
              <div className="col-12" key={index}>
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`row align-items-center ${index % 2 !== 0 ? 'flex-md-row-reverse' : ''}`}
                >
                  {/* Content Column */}
                  <div className="col-md-5">
                    <motion.div 
                      whileHover={{ scale: 1.02 }}
                      className={`fluent-card p-4 border-0 shadow-lg ${index % 2 === 0 ? 'text-md-end' : 'text-md-start'}`}
                      style={{ borderTop: `4px solid ${exp.color} !important` }}
                    >
                      <div className={`badge-data ${exp.badge} mb-3`}>{exp.period}</div>
                      <h4 className="fw-black text-ms-dark mb-1">{exp.role}</h4>
                      <h6 className="fw-bold mb-3" style={{ color: exp.color }}>{exp.company}</h6>
                      <div className={`p-3 rounded-3 bg-light border-start border-4 mb-0`} style={{ borderColor: exp.color }}>
                        <p className="fst-italic text-muted small mb-0">"{exp.desc}"</p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Icon Column (The center dot) */}
                  <div className="col-md-2 d-none d-md-flex justify-content-center position-relative">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      className="bg-white rounded-circle d-flex align-items-center justify-content-center shadow-sm border"
                      style={{ width: '50px', height: '50px', zIndex: 2, borderColor: exp.color }}
                    >
                      <div className="rounded-circle" style={{ width: '12px', height: '12px', backgroundColor: exp.color }}></div>
                    </motion.div>
                  </div>

                  {/* Achievements Column */}
                  <div className="col-md-5">
                    <div className="d-flex flex-column gap-3">
                      {exp.achievements.map((item, i) => (
                        <motion.div 
                          key={i}
                          initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          whileHover={{ x: index % 2 === 0 ? 10 : -10, backgroundColor: '#fff' }}
                          className="fluent-card p-3 shadow-sm d-flex align-items-center gap-3"
                          style={{ borderLeft: `3px solid ${exp.color}` }}
                        >
                          <div className="rounded-circle p-2 bg-light text-ms-dark" style={{ color: exp.color }}>
                            {item.icon}
                          </div>
                          <span className="small fw-bold text-muted">{item.text}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}