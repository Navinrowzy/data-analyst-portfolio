"use client";
import { motion } from "framer-motion";
import { Database, LineChart, FileSpreadsheet, Cpu, Globe, BarChart } from "lucide-react";

const skills = [
  { 
    name: "Power BI / DAX", 
    level: 95, 
    icon: <LineChart size={28} />, 
    color: "#f2c811", // Power BI Gold
    badge: "badge-pbi",
    desc: "Advanced modeling, DAX measures, and Paginated Reports."
  },
  { 
    name: "SQL Server", 
    level: 90, 
    icon: <Database size={28} />, 
    color: "#f34f1c", // SQL Orange
    badge: "badge-sql",
    desc: "Complex queries, stored procedures, and performance tuning."
  },
  { 
    name: "Excel VBA", 
    level: 98, 
    icon: <FileSpreadsheet size={28} />, 
    color: "#21a366", // Excel Green
    badge: "badge-excel",
    desc: "Macro automation, Power Query, and financial modeling."
  }
];

export default function Skills() {
  return (
    // FIXED: Added id="skills" for navigation
    <section id="skills" className="py-5 position-relative overflow-hidden">
      
      {/* Visual background decoration */}
      <div className="position-absolute top-0 start-0 w-100 h-100 bg-dot-grid opacity-25" style={{ zIndex: -1 }}></div>

      <div className="container py-5">
        <div className="text-center mb-5">
          <motion.h6 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary fw-bold ls-widest text-uppercase mb-2"
          >
            Expertise
          </motion.h6>
          <h2 className="text-gradient display-4 fw-black">Technical Arsenal</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            Bridging the gap between raw data and executive decisions with enterprise-grade tools.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {skills.map((skill, i) => (
            <div className="col-lg-4 col-md-6" key={i}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }} 
                className="fluent-card p-4 h-100 d-flex flex-column"
              >
                {/* Icon Header */}
                <div className="d-flex justify-content-between align-items-start mb-4">
                  <div 
                    className="rounded-4 d-flex align-items-center justify-content-center shadow-sm" 
                    style={{ 
                        width: '60px', 
                        height: '60px', 
                        backgroundColor: `${skill.color}15`, 
                        color: skill.color,
                        border: `1px solid ${skill.color}30`
                    }}
                  >
                    {skill.icon}
                  </div>
                  <div className={`badge-data ${skill.badge}`}>
                    {skill.level >= 95 ? 'Expert' : 'Advanced'}
                  </div>
                </div>

                {/* Content */}
                <h4 className="fw-black text-ms-dark mb-2">{skill.name}</h4>
                <p className="small text-muted mb-4 flex-grow-1">
                  {skill.desc}
                </p>
                
                {/* Progress Bar Area */}
                <div className="mt-auto">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="small fw-bold text-uppercase ls-widest opacity-75">Proficiency</span>
                    <span className="small fw-black" style={{ color: skill.color }}>{skill.level}%</span>
                  </div>
                  <div className="progress overflow-visible" style={{ height: '6px', backgroundColor: '#eee' }}>
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="progress-bar shadow-sm"
                      style={{ 
                        backgroundColor: skill.color, 
                        borderRadius: '10px',
                        position: 'relative'
                      }}
                    >
                        {/* Glow effect at the end of progress bar */}
                        <div style={{
                            position: 'absolute',
                            right: '-4px',
                            top: '-3px',
                            width: '12px',
                            height: '12px',
                            borderRadius: '50%',
                            backgroundColor: skill.color,
                            boxShadow: `0 0 10px ${skill.color}`
                        }}></div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}