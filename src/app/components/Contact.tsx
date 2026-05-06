"use client";
import React from "react";
import { motion } from "framer-motion";
import { Mail, LinkIcon, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Add logic for form submission here
  };

  return (
    <section id="contact" className="py-5 bg-white position-relative">
      {/* Background Accent - Soft Microsoft Gray */}
      <div 
        className="position-absolute top-0 end-0 h-100 bg-light d-none d-lg-block" 
        style={{ width: '25%', zIndex: 0, opacity: 0.5 }} 
      />

      <div className="container py-5 position-relative" style={{ zIndex: 1 }}>
        <div className="row g-5 align-items-center">
          
          {/* Left Side: Contact Information */}
          <div className="col-lg-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h6 className="text-primary fw-bold text-uppercase ls-widest mb-3">Inquiry</h6>
              <h2 className="display-5 fw-black text-ms-dark mb-4 ls-tighter">
                Let's refine your<br />
                <span className="text-primary fst-italic">data strategy.</span>
              </h2>
              <p className="text-muted mb-5 pe-lg-4">
                Looking to optimize your reporting ecosystem or solve a complex data architectural challenge? 
                Reach out to initiate a strategic consultation.
              </p>

              {/* Contact Methods */}
              <div className="d-flex flex-column gap-4">
                <motion.div whileHover={{ x: 10 }} className="d-flex align-items-center gap-4 group">
                  <div className="bg-light p-3 rounded-3 text-primary border">
                    <Mail size={24} />
                  </div>
                  <div>
                    <div className="small fw-bold text-muted text-uppercase ls-widest mb-1">Direct</div>
                    <div className="fw-black text-ms-dark">hello@karthikeyan.pro</div>
                  </div>
                </motion.div>

                <motion.div whileHover={{ x: 10 }} className="d-flex align-items-center gap-4 group">
                  <div className="bg-light p-3 rounded-3 text-primary border">
                    <LinkIcon size={24} />
                  </div>
                  <div>
                    <div className="small fw-bold text-muted text-uppercase ls-widest mb-1">Network</div>
                    <div className="fw-black text-ms-dark">linkedin.com/in/datapro</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: The Contact Card */}
          <div className="col-lg-7">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="fluent-card p-4 p-md-5 shadow-lg border-0"
              style={{ background: '#ffffff' }}
            >
              <div className="d-flex align-items-center gap-2 mb-5">
                <MessageSquare size={18} className="text-primary" />
                <span className="small fw-bold text-uppercase ls-widest text-muted">Strategic Brief</span>
              </div>

              <form onSubmit={handleSubmit} className="row g-4">
                <div className="col-md-6">
                  <label className="small fw-black text-primary text-uppercase ls-widest mb-2">Identification</label>
                  <input 
                    type="text" 
                    className="fluent-input" 
                    placeholder="YOUR FULL NAME"
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="small fw-black text-primary text-uppercase ls-widest mb-2">Coordinates</label>
                  <input 
                    type="email" 
                    className="fluent-input" 
                    placeholder="EMAIL ADDRESS"
                    required
                  />
                </div>
                <div className="col-12">
                  <label className="small fw-black text-primary text-uppercase ls-widest mb-2">Project Objectives</label>
                  <textarea 
                    className="fluent-input" 
                    rows={4} 
                    placeholder="DESCRIBE YOUR DATA CHALLENGES AND GOALS..."
                    required
                  ></textarea>
                </div>
                <div className="col-12 pt-3">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit" 
                    className="btn-ms-main w-100 d-flex align-items-center justify-content-center gap-3"
                  >
                    INITIATE CONSULTATION
                    <Send size={16} />
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}