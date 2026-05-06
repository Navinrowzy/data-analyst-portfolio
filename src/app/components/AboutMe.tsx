"use client";
import { motion } from "framer-motion";

export default function AboutMe() {
  return (
    <section id="about" className="py-5 bg-white position-relative overflow-hidden">
      {/* Subtle Background Accent */}
      <div 
        className="position-absolute top-0 end-0 h-100 bg-light d-none d-lg-block" 
        style={{ width: '30%', zIndex: 0 }} 
      />
      
      <div className="container position-relative" style={{ zIndex: 1 }}>
        {/* Header Line */}
        <div className="d-flex justify-content-between align-items-center mb-5 border-bottom pb-4">
          <div className="d-flex gap-1">
            <div className="bg-primary rounded-pill" style={{ width: '40px', height: '4px' }} />
            <div className="bg-light rounded-pill" style={{ width: '10px', height: '4px' }} />
          </div>
          <span className="small fw-black text-primary ls-widest text-uppercase">
            Karthikeyan // Profile Architecture
          </span>
        </div>

        <div className="row g-5 align-items-start">
          {/* Image Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="col-lg-5"
          >
            <div className="position-relative">
              <div className="rounded-5 overflow-hidden shadow-lg border border-5 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop" 
                  alt="Profile" 
                  className="img-fluid"
                  style={{ filter: 'grayscale(100%)', transition: '1s' }}
                  onMouseOver={(e) => (e.currentTarget.style.filter = 'grayscale(0%)')}
                  onMouseOut={(e) => (e.currentTarget.style.filter = 'grayscale(100%)')}
                />
              </div>
              
              {/* Floating Microsoft-Style Badge */}
              <div 
                className="position-absolute bottom-0 end-0 bg-primary text-white p-4 rounded-4 shadow-lg mb-n3 me-n3"
                style={{ width: '150px' }}
              >
                <div className="small fw-bold text-uppercase ls-widest opacity-75">Years<br/>Exp.</div>
                <div className="display-6 fw-black">05+</div>
              </div>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-lg-7 ps-lg-5"
          >
            <h6 className="text-primary fw-bold text-uppercase ls-widest mb-4">
              <span className="border-bottom border-primary border-2 me-2" style={{ width: '30px', display: 'inline-block' }}></span>
              Expert Context
            </h6>
            <h3 className="display-5 fw-black text-ms-dark mb-4 ls-tight">
              Architecting the bridge between <span className="text-primary fst-italic">complex data</span> and strategic impact.
            </h3>
            
            <div className="border-start border-4 border-primary ps-4 mb-4">
              <p className="lead fw-bold text-ms-dark">
                "Data is noise until it meets narrative. My mission is to strip away complexity to reveal the core drivers of business growth."
              </p>
            </div>
            
            <p className="text-muted mb-4">
              Transitioning from high-stakes financial modeling to enterprise BI solutions, I've developed a signature approach that blends technical rigor with aesthetic clarity. I don't just solve problems; I build systems that prevent them.
            </p>

            <div className="row pt-4 border-top">
              <div className="col-6">
                <div className="small text-uppercase fw-bold text-muted ls-widest mb-1">Global Presence</div>
                <div className="small fw-black text-ms-dark">REMOTE / WORLDWIDE</div>
              </div>
              <div className="col-6">
                <div className="small text-uppercase fw-bold text-muted ls-widest mb-1">Core Focus</div>
                <div className="small fw-black text-ms-dark">ENTERPRISE ANALYTICS</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}