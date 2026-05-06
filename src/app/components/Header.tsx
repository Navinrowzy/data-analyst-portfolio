"use client";
export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg fixed-top glass-header py-3">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center fw-bold text-ms-blue" href="#">
          <div className="bg-primary text-white rounded px-2 me-2">K</div>
          KARTHIKEYAN.PRO
        </a>
        
        {/* Added toggler for mobile devices */}
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul className="navbar-nav gap-4 small fw-bold text-uppercase">
            <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
            {/* FIXED: changed #Skills to #skills */}
            <li className="nav-item"><a className="nav-link" href="#skills">Skills</a></li>
            <li className="nav-item"><a className="nav-link" href="#experience">Experience</a></li>
            <li className="nav-item"><a className="nav-link" href="#projects">Projects</a></li>
            {/* FIXED: changed #education to #background */}
            <li className="nav-item"><a className="nav-link" href="#background">Background</a></li>
            <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
          </ul>
        </div>
        <a href="/resume.pdf" className="btn btn-outline-secondary btn-sm fw-bold px-3 d-none d-lg-block">GET CV</a>
      </div>
    </nav>
  );
}