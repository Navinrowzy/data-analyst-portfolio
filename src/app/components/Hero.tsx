"use client";
import { motion } from "framer-motion";
import { BarChart2, Database, FileSpreadsheet, ArrowRight, Activity } from "lucide-react";

export default function Hero() {
  // Shared style for the compact chips to ensure consistency
  const chipStyle = {
    height: '75px',         // Fixed height for all chips
    padding: '0.6rem 0.8rem', // Tight padding
    display: 'flex',
    flexDirection: 'column' as 'column',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
    border: '1px solid rgba(0, 120, 212, 0.1)'
  };

  return (
    <section className="vh-100 d-flex align-items-center position-relative overflow-hidden bg-dot-grid">
      <div className="container">
        <div className="row align-items-center">
          
          {/* Left Content */}
          <div className="col-lg-7 text-center text-lg-start pe-lg-5" style={{ zIndex: 10 }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="d-flex align-items-center justify-content-center justify-content-lg-start gap-2 mb-3">
                <span className="badge-data badge-pbi" style={{fontSize: '0.6rem'}}>Power BI</span>
                <span className="badge-data badge-azure" style={{fontSize: '0.6rem'}}>SQL Architect</span>
              </div>
              
              <h6 className="text-primary fw-black ls-widest text-uppercase mb-2 small">
                Business Analyst & BI Expert
              </h6>
              
              <h1 className="display-1 fw-black text-ms-dark ls-tighter mb-3">
                KARTHIKEYAN<span className="text-primary">.</span>
              </h1>
              
              <h2 className="display-5 text-muted fw-bold mb-5" style={{ maxWidth: '90%' }}>
                Turning <span className="text-gradient">Raw Data</span> into Business Clarity.
              </h2>
              
              <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
                <motion.a 
                  href="#projects"
                  whileHover={{ scale: 1.05 }}
                  className="btn-ms-main text-decoration-none d-flex align-items-center justify-content-center gap-2"
                >
                  VIEW WORK <ArrowRight size={16} />
                </motion.a>
                <a href="#contact" className="btn btn-outline-dark fw-bold px-4 py-3 rounded-3 border-2 small">
                  CONTACT ME
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Content: Compact Floating "Data Chips" */}
          <div className="col-lg-5 d-none d-lg-block position-relative" style={{ height: '400px' }}>
            
            {/* Chip 1: Power BI */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="fluent-card hero-float-card position-absolute shadow-sm"
              style={{ ...chipStyle, top: '15%', right: '5%', width: '150px' }}
            >
              <div className="d-flex align-items-center gap-2 mb-1">
                <div className="p-1 rounded bg-warning bg-opacity-10 text-warning">
                  <BarChart2 size={14} />
                </div>
                <span className="fw-black" style={{fontSize: '0.65rem', color: '#666'}}>KPI Status</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <span className="fw-black text-ms-dark" style={{fontSize: '1rem', lineHeight: '1'}}>+24%</span>
                <Activity size={12} className="text-success" />
              </div>
            </motion.div>

            {/* Chip 2: SQL */}
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="fluent-card hero-float-card position-absolute shadow-sm"
              style={{ ...chipStyle, top: '45%', right: '40px', width: '170px' }}
            >
              <div className="d-flex align-items-center gap-2 mb-1">
                <div className="p-1 rounded bg-danger bg-opacity-10 text-danger">
                  <Database size={14} />
                </div>
                <span className="fw-black" style={{fontSize: '0.65rem', color: '#666'}}>Database</span>
              </div>
              <code className="text-danger fw-bold d-block" style={{fontSize: '0.6rem', whiteSpace: 'nowrap'}}>SELECT trends FROM...</code>
            </motion.div>

            {/* Chip 3: Automation */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="fluent-card hero-float-card position-absolute shadow-sm"
              style={{ ...chipStyle, bottom: '15%', right: '10px', width: '150px' }}
            >
              <div className="d-flex align-items-center gap-2 mb-1">
                <div className="p-1 rounded bg-success bg-opacity-10 text-success">
                  <FileSpreadsheet size={14} />
                </div>
                <span className="fw-black" style={{fontSize: '0.65rem', color: '#666'}}>Macros</span>
              </div>
              <span className="text-success fw-bold d-flex align-items-center gap-1" style={{fontSize: '0.6rem'}}>
                <span className="spinner-grow spinner-grow-sm" style={{width: '6px', height: '6px'}}></span> Service Active
              </span>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}