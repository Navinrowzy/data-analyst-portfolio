"use client";
import React from "react";
import { motion } from "framer-motion";
import {LinkIcon , Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { icon: <LinkIcon size={20} />, href: "#", label: "LinkedIn" },

    { icon: <Mail size={20} />, href: "mailto:hello@analyst.pro", label: "Email" },
  ];

  return (
    <footer className="py-5 border-top bg-white mt-5">
      <div className="container">
        {/* Top Row: Brand and Navigation */}
        <div className="row align-items-center mb-5 gy-4">
          <div className="col-md-4 text-center text-md-start">
            <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-2 mb-2">
              <div 
                className="bg-primary text-white rounded d-flex align-items-center justify-content-center fw-bold" 
                style={{ width: '32px', height: '32px' }}
              >
                K
              </div>
              <span className="fw-black ls-widest small text-uppercase">
                Karthikeyan<span className="text-primary">.Pro</span>
              </span>
            </div>
            <p className="small text-muted mb-0 fw-semibold">
              Translating data into strategic decisions.
            </p>
          </div>

          <div className="col-md-4 text-center">
            <motion.button
              whileHover={{ y: -5 }}
              onClick={scrollToTop}
              className="btn btn-light rounded-circle border shadow-sm p-3"
              aria-label="Scroll to top"
            >
              <ArrowUp size={20} className="text-primary" />
            </motion.button>
          </div>

          <div className="col-md-4 text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="text-muted p-2 rounded-circle hover-bg-light transition-all d-flex align-items-center justify-content-center border"
                  style={{ width: '40px', height: '40px', textDecoration: 'none' }}
                  title={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Legal & Status */}
        <div className="row pt-4 border-top">
          <div className="col-md-6 text-center text-md-start">
            <p className="small text-muted fw-bold text-uppercase ls-widest mb-0">
              © {currentYear} Business Analyst Portfolio. All Rights Reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-4 mt-2 mt-md-0">
              <span className="small text-muted fw-bold text-uppercase ls-widest d-flex align-items-center gap-2">
                <span className="bg-success rounded-circle" style={{ width: '8px', height: '8px' }}></span>
                Available for Projects
              </span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hover-bg-light:hover {
          background-color: var(--ms-light);
          color: var(--ms-blue) !importaant;
          border-color: var(--ms-blue) !important;
        }
        .transition-all {
          transition: all 0.3s ease;
        }
      `}</style>
    </footer>
  );
}