export default function Portfolio() {
  return (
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
                    <img src="/images/img-1.png" alt="Portfolio" className="image" />
                    <div className="overlay">
                      <div className="text">
                        <h4 className="some_text"><a href="#">Read More</a></h4>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 padding_0">
                  <div className="container_main">
                    <img src="/images/img-2.png" alt="Portfolio" className="image" />
                    <div className="overlay">
                      <div className="text">
                        <h4 className="some_text"><a href="#">Read More</a></h4>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-md-4 padding_right0">
                  <div className="container_main">
                    <img src="/images/img-3.png" alt="Portfolio" className="image" />
                    <div className="overlay">
                      <div className="text">
                        <h4 className="some_text"><a href="#">Read More</a></h4>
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
  );
}
