"use client";

export default function Home() {
  return (
    <>
      <div className="banner_section layout_padding">
        <div className="container">
          <div id="my_slider" className="carousel slide" data-ride="carousel">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div className="row">
                  <div className="col-md-6">
                    <h3 className="banner_taital_1">Transform Your Space</h3>
                    <h1 className="banner_taital">With Expert Painting</h1>
                    <p className="banner_text">
                      Professional painting services that bring color and life
                      to your residential and commercial properties. Quality
                      craftsmanship, premium materials, and exceptional results
                      guaranteed.
                    </p>
                    <div className="btn_main">
                      <div className="contact_bt">
                        <a href="#">Read More</a>
                      </div>
                      <div className="more_bt active">
                        <a href="#">Contact Us</a>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="banner_img">
                      <img src="/images/banner-img.png" alt="Banner" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="services_section margin_top90">
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <h1 className="services_taital">What we do</h1>
            </div>
          </div>
        </div>
        <div className="services_section_2">
          <div className="container">
            <div className="row">
              <div className="col-md-4">
                <div className="service_box active">
                  <div className="house_icon">
                    <img
                      src="/images/icon-1.png"
                      className="image_1"
                      alt="Home Paint"
                    />
                    <img
                      src="/images/icon-1.png"
                      className="image_2"
                      alt="Home Paint"
                    />
                  </div>
                  <h3 className="corporate_text">Residential Painting</h3>
                  <p className="chunks_text">
                    Transform your home with our expert interior and exterior
                    painting services. We use premium paints and meticulous
                    techniques to deliver flawless finishes that enhance your
                    living spaces.
                  </p>
                  <div className="readmore_button">
                    <a href="#">
                      Read More
                      <span className="arrow_icon">
                        <i className="fa fa-arrow-right" aria-hidden="true"></i>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="service_box">
                  <div className="house_icon">
                    <img
                      src="/images/icon-2.png"
                      className="image_1"
                      alt="Office Paint"
                    />
                    <img
                      src="/images/icon-5.png"
                      className="image_2"
                      alt="Office Paint"
                    />
                  </div>
                  <h3 className="corporate_text">Commercial Painting</h3>
                  <p className="chunks_text">
                    Professional office and commercial space painting that
                    creates productive environments. Minimal disruption to your
                    business operations with flexible scheduling and efficient
                    project completion.
                  </p>
                  <div className="readmore_button">
                    <a href="#">
                      Read More
                      <span className="arrow_icon">
                        <i className="fa fa-arrow-right" aria-hidden="true"></i>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="service_box">
                  <div className="house_icon">
                    <img
                      src="/images/icon-3.png"
                      className="image_1"
                      alt="Hotels Paint"
                    />
                    <img
                      src="/images/icon-6.png"
                      className="image_2"
                      alt="Hotels Paint"
                    />
                  </div>
                  <h3 className="corporate_text">Hospitality Painting</h3>
                  <p className="chunks_text">
                    Specialized painting services for hotels, restaurants, and
                    hospitality venues. We understand the importance of
                    aesthetics and durability in high-traffic commercial
                    environments.
                  </p>
                  <div className="readmore_button">
                    <a href="#">
                      Read More
                      <span className="arrow_icon">
                        <i className="fa fa-arrow-right" aria-hidden="true"></i>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="about_section layout_padding">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-6">
              <div className="about_taital_main">
                <h1 className="about_taital">About Our Company</h1>
                <p className="about_text">
                  With over a decade of experience in the painting industry,
                  we've built our reputation on quality workmanship,
                  reliability, and customer satisfaction. Our team of certified
                  professionals is dedicated to transforming spaces with
                  precision and care, using only the finest materials and proven
                  techniques.
                </p>
                <div className="read_bt">
                  <a href="#">
                    Read More
                    <span className="arrow_icon">
                      <i className="fa fa-arrow-right" aria-hidden="true"></i>
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-md-6 padding_right0">
              <div className="about_img">
                <img src="/images/about-img.png" alt="About" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="portfolio_section layout_padding">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1 className="portfolio_taital">Our Portfolio</h1>
            </div>
          </div>
        </div>
        <div className="portfolio_section_2 layout_padding">
          <div className="container-fluid">
            <div className="pets_section">
              <div className="pets_section_2">
                <div className="row">
                  <div className="col-md-4">
                    <div className="container_main">
                      <img
                        src="/images/img-1.png"
                        alt="Portfolio"
                        className="image"
                      />
                      <div className="overlay">
                        <div className="text">
                          <h4 className="some_text">
                            <a href="#">Read More</a>
                          </h4>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 padding_0">
                    <div className="container_main">
                      <img
                        src="/images/img-2.png"
                        alt="Portfolio"
                        className="image"
                      />
                      <div className="overlay">
                        <div className="text">
                          <h4 className="some_text">
                            <a href="#">Read More</a>
                          </h4>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4 padding_right0">
                    <div className="container_main">
                      <img
                        src="/images/img-3.png"
                        alt="Portfolio"
                        className="image"
                      />
                      <div className="overlay">
                        <div className="text">
                          <h4 className="some_text">
                            <a href="#">Read More</a>
                          </h4>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="company_section layout_padding">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1 className="company_taital">Why Choose Us</h1>
              <p className="company_text">
                We stand behind every project with comprehensive warranties and
                a commitment to excellence. Our licensed and insured
                professionals deliver superior results on time and within
                budget. From color consultation to final inspection, we ensure
                your complete satisfaction with meticulous attention to detail.
              </p>
              <div className="readmore_bt">
                <a href="#">Read More</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="customer_section layout_padding">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <h1 className="customer_taital">What says our customers</h1>
            </div>
          </div>
          <div className="customer_section_2">
            <div className="client_box">
              <div className="client_left">
                <div className="client_img">
                  <img src="/images/client-img.png" alt="Client" />
                </div>
              </div>
              <div className="client_middle">
                <h4 className="client_text">Sarah Mitchell</h4>
                <p className="consectetur_text">Homeowner</p>
              </div>
              <div className="client_right">
                <p className="lorem_text">
                  Outstanding service from start to finish! The team was
                  professional, punctual, and the quality of work exceeded our
                  expectations. Our home looks absolutely stunning. Highly
                  recommend for anyone looking for reliable painters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="newsletter_section layout_padding">
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="newsletter_main">
                <h1 className="newsletter_taital">
                  Get <br />
                  Your Free Consultation
                </h1>
                <div className="get_bt">
                  <a href="#">Get A Quote</a>
                </div>
              </div>
              <p className="dummy_text">
                Ready to transform your space? Contact us today for a free,
                no-obligation consultation and quote. Our experts will assess
                your project and provide professional recommendations tailored
                to your needs and budget.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
