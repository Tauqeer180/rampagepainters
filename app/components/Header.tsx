'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="header_section">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-lg-3 col-md-3 col-6">
            <div className="logo">
              <Link href="/"><img src="/images/Logo.png" alt="Rampage Painters" /></Link>
            </div>
          </div>
          <div className="col-lg-9 col-md-9 col-6">
            <div className="header_right">
              <nav className="main_nav">
                <Link href="/">Home</Link>
                <Link href="/services">Services</Link>
                <Link href="/about">About</Link>
                <Link href="/portfolio">Portfolio</Link>
                <Link href="/testimonial">Testimonials</Link>
                <Link href="/contact" className="nav_cta">Get Quote</Link>
              </nav>
              <div className="mobile_menu">
                <span onClick={() => setIsOpen(true)} className="menu_toggle">
                  <i className="fa fa-bars"></i>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`mobile_overlay ${isOpen ? 'active' : ''}`} style={{ width: isOpen ? '100%' : '0%' }}>
        <span className="close_btn" onClick={() => setIsOpen(false)}>&times;</span>
        <div className="mobile_nav_content">
          <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/services" onClick={() => setIsOpen(false)}>Services</Link>
          <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="/portfolio" onClick={() => setIsOpen(false)}>Portfolio</Link>
          <Link href="/testimonial" onClick={() => setIsOpen(false)}>Testimonials</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)}>Get Quote</Link>
        </div>
      </div>
    </header>
  );
}
