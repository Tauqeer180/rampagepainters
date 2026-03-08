export default function Services() {
  return (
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
                  <img src="/images/icon-1.png" className="image_1" alt="Home Paint" />
                  <img src="/images/icon-1.png" className="image_2" alt="Home Paint" />
                </div>
                <h3 className="corporate_text">Home Paint</h3>
                <p className="chunks_text">Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation</p>
                <div className="readmore_button"><a href="#">Read More<span className="arrow_icon"><i className="fa fa-arrow-right" aria-hidden="true"></i></span></a></div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="service_box">
                <div className="house_icon">
                  <img src="/images/icon-2.png" className="image_1" alt="Office Paint" />
                  <img src="/images/icon-5.png" className="image_2" alt="Office Paint" />
                </div>
                <h3 className="corporate_text">Offics Paint</h3>
                <p className="chunks_text">consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation</p>
                <div className="readmore_button"><a href="#">Read More<span className="arrow_icon"><i className="fa fa-arrow-right" aria-hidden="true"></i></span></a></div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="service_box">
                <div className="house_icon">
                  <img src="/images/icon-3.png" className="image_1" alt="Hotels Paint" />
                  <img src="/images/icon-6.png" className="image_2" alt="Hotels Paint" />
                </div>
                <h3 className="corporate_text">Hotels Paint</h3>
                <p className="chunks_text">consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation</p>
                <div className="readmore_button"><a href="#">Read More<span className="arrow_icon"><i className="fa fa-arrow-right" aria-hidden="true"></i></span></a></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
