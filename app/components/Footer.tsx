import Link from "next/link";

export default function Footer() {
  return (
    <footer className="premium_footer">
      <div className="footer_main">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-6">
              <div className="footer_widget">
                <div className="footer_logo">
                  <Link href="/">
                    <img src="/images/Logo.png" alt="Rampage Painters" />
                  </Link>
                </div>
                <p className="footer_desc">
                  Professional painting services with over a decade of
                  experience. We transform spaces with quality craftsmanship and
                  exceptional customer service.
                </p>
                <div className="footer_social">
                  <a href="#" aria-label="Facebook">
                    <i className="fa fa-facebook"></i>
                  </a>
                  <a href="#" aria-label="Twitter">
                    <i className="fa fa-twitter"></i>
                  </a>
                  <a href="#" aria-label="LinkedIn">
                    <i className="fa fa-linkedin"></i>
                  </a>
                  <a href="#" aria-label="Instagram">
                    <i className="fa fa-instagram"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-md-6">
              <div className="footer_widget">
                <h3 className="footer_title">Quick Links</h3>
                <ul className="footer_links">
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <Link href="/services">Services</Link>
                  </li>
                  <li>
                    <Link href="/about">About</Link>
                  </li>
                  <li>
                    <Link href="/portfolio">Portfolio</Link>
                  </li>
                  <li>
                    <Link href="/contact">Contact</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="footer_widget">
                <h3 className="footer_title">Contact Info</h3>
                <ul className="footer_contact">
                  <li>
                    <i className="fa fa-map-marker"></i>
                    <span>Canberra, ACT, Australia, 2914</span>
                  </li>
                  <li>
                    <i className="fa fa-phone"></i>
                    <a href="tel:+61470477198">+61 470 477 198</a>
                  </li>
                  <li>
                    <i className="fa fa-envelope"></i>
                    <a href="mailto:rampagepainters@outlook.com">
                      rampagepainters@outlook.com
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="footer_widget">
                <h3 className="footer_title">Newsletter</h3>
                <p className="footer_newsletter_text">
                  Subscribe for updates and special offers
                </p>
                <form className="footer_newsletter">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="newsletter_input"
                  />
                  <button type="submit" className="newsletter_btn">
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer_bottom">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="copyright_text">
                © 2024 Rampage Painters. All Rights Reserved.
              </p>
            </div>
            <div className="col-md-6">
              <div className="footer_bottom_links">
                <Link href="#">Privacy Policy</Link>
                <Link href="#">Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
