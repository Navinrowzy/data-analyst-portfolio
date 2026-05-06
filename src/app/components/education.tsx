"use client";
import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award, BarChart, CheckCircle2 } from "lucide-react";

const educationData = [
  {
    degree: "Master of Science in Data Analytics",
    institution: "Tech University of Modern Sciences",
    period: "2016 - 2018",
    color: "var(--ms-blue)",
    badge: "badge-azure",
    icon: <GraduationCap size={28} />,
    details: "Specialized in Predictive Modeling and Big Data Architectures. Graduated with Honors.",
    focus: ["Statistical Analysis", "Machine Learning", "Big Data Architecture"]
  },
  {
    degree: "Bachelor of Technology in Computer Science",
    institution: "State Engineering College",
    period: "2012 - 2016",
    color: "var(--excel-green)",
    badge: "badge-excel",
    icon: <BookOpen size={28} />,
    details: "Foundational studies in Database Management Systems, Algorithms, and Business Statistics.",
    focus: ["DBMS Optimization", "Data Structures", "Linear Algebra"]
  }
];

export default function Education() {
  return (
    // id="background" must be lowercase to match Header.tsx href="#background"
    <section id="background" className="py-5 bg-white position-relative overflow-hidden">
      
      {/* Background decoration from globals.css */}
      <div className="position-absolute top-0 end-0 w-100 h-100 bg-dot-grid opacity-25" style={{ zIndex: 0 }}></div>

      <div className="container py-5 position-relative" style={{ zIndex: 1 }}>
        <div className="text-center mb-5">
          <motion.h6 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary fw-bold ls-widest text-uppercase mb-2"
          >
            Academic Foundations
          </motion.h6>
          <h2 className="text-gradient display-4 fw-black mb-3">Professional Background</h2>
          <div className="bg-primary mx-auto mb-4" style={{ width: '60px', height: '4px', borderRadius: '2px' }}></div>
        </div>

        <div className="row g-4 justify-content-center">
          {educationData.map((edu, i) => (
            <div className="col-lg-6" key={i}>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                // THE "LIFTING" ANIMATION:
                whileHover={{ 
                  y: -15, 
                  scale: 1.02,
                  transition: { duration: 0.3, ease: "easeOut" } 
                }}
                className="fluent-card p-4 d-flex flex-column shadow-sm"
                style={{ borderTop: `5px solid ${edu.color}`, cursor: 'default' }}
              >
                {/* Header Section */}
                <div className="d-flex justify-content-between align-items-start mb-4">
                  <div 
                    className="rounded-4 d-flex align-items-center justify-content-center shadow-sm" 
                    style={{ 
                        width: '64px', 
                        height: '64px', 
                        backgroundColor: `${edu.color}15`, 
                        color: edu.color,
                        border: `1px solid ${edu.color}30`
                    }}
                  >
                    {edu.icon}
                  </div>
                  <div className={`badge-data ${edu.badge}`}>
                    {edu.period}
                  </div>
                </div>

                {/* Body Section */}
                <div className="flex-grow-1">
                  <h4 className="fw-black text-ms-dark mb-1 lh-sm">{edu.degree}</h4>
                  <div className="d-flex align-items-center gap-2 mb-4">
                    <Award size={16} className="text-primary" />
                    <span className="small fw-bold text-uppercase ls-widest text-muted">
                      {edu.institution}
                    </span>
                  </div>
                  
                  <p className="text-muted mb-4 border-start border-3 ps-3" style={{ fontSize: '0.95rem' }}>
                    {edu.details}
                  </p>

                  <div className="mb-4">
                    <div className="small fw-black text-uppercase ls-widest text-primary mb-2" style={{ fontSize: '0.7rem' }}>
                      Core Specializations
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                      {edu.focus.map((skill, idx) => (
                        <span key={idx} className="badge-data bg-white text-dark border shadow-sm px-3 py-1 fw-semibold">
                          <CheckCircle2 size={12} className="me-1 text-primary" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Section */}
                <div className="mt-auto pt-3 border-top d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2 text-primary">
                    <BarChart size={16} />
                    <span className="small fw-black text-uppercase ls-widest" style={{ fontSize: '0.65rem' }}>
                      Analytical Core
                    </span>
                  </div>
                  <div className="small text-muted fw-bold">Verified</div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}