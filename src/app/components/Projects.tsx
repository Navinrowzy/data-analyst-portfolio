"use client";
import { motion } from "framer-motion";
import { ExternalLink, Layout, CheckCircle, Database, BarChart, FileText } from "lucide-react";

const projectData = [
  {
    title: "Global Sales Intelligence",
    category: "Power BI",
    badge: "badge-pbi",
    icon: <BarChart size={20} />,
    desc: "Real-time KPI tracking for retail chains across 4 continents using 12M+ rows.",
    tags: ["DAX", "Power Query", "Azure"],
    color: "var(--pbi-yellow)"
  },
  {
    title: "Supply Chain Optimization",
    category: "SQL & Python",
    badge: "badge-sql",
    icon: <Database size={20} />,
    desc: "Automated ETL pipeline predicting inventory shortages using historical trends.",
    tags: ["T-SQL", "Python", "ETL"],
    color: "var(--sql-orange)"
  },
  {
    title: "FP&A Financial Model",
    category: "Excel VBA",
    badge: "badge-excel",
    icon: <FileText size={20} />,
    desc: "Automated auditing and consolidation model for Q4 revenue projections.",
    tags: ["VBA", "Macros", "Financials"],
    color: "var(--excel-green)"
  }
];

export default function Projects() {
  return (
    // FIXED: Added id="projects" for Navbar navigation
    <section id="projects" className="py-5 bg-white position-relative">
      
      {/* Background decoration */}
      <div className="position-absolute top-0 start-0 w-100 h-100 bg-dot-grid opacity-25" style={{ zIndex: 0 }}></div>

      <div className="container py-5 position-relative" style={{ zIndex: 1 }}>
        <div className="text-center mb-5">
          <motion.h6 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-primary fw-bold ls-widest text-uppercase mb-2"
          >
            Execution
          </motion.h6>
          <h2 className="text-gradient display-4 fw-black">Analytics Case Studies</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: '600px' }}>
            Transforming complex datasets into actionable business intelligence through rigorous analysis.
          </p>
        </div>

        <div className="row g-4">
          {projectData.map((project, i) => (
            <div className="col-lg-4 col-md-6" key={i}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="fluent-card p-0"
              >
                {/* Image Placeholder with Color Glow */}
                <div 
                  className="d-flex align-items-center justify-content-center" 
                  style={{ 
                    height: '180px', 
                    background: `linear-gradient(135deg, ${project.color}15 0%, #ffffff 100%)`,
                    borderBottom: '1px solid rgba(0,0,0,0.05)'
                  }}
                >
                  <div style={{ color: project.color, opacity: 0.8 }}>
                    {project.icon}
                    <Layout size={60} strokeWidth={1} />
                  </div>
                </div>

                {/* Content Area */}
                <div className="p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className={`badge-data ${project.badge}`}>
                       {project.category}
                    </div>
                    <CheckCircle size={18} className="text-success" />
                  </div>

                  <h4 className="fw-black text-ms-dark mb-3">{project.title}</h4>
                  <p className="small text-muted mb-4" style={{ height: '40px' }}>
                    {project.desc}
                  </p>
                  
                  <div className="d-flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="small fw-bold text-muted px-2 py-1 bg-light rounded border">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn btn-sm btn-ms-main w-100 fw-bold d-flex align-items-center justify-content-center gap-2"
                  >
                    VIEW CASE STUDY <ExternalLink size={14} />
                  </motion.button>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}