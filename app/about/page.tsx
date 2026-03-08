export default function About() {
  return (
    <div className="about_section layout_padding">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-6">
            <div className="about_taital_main">
              <h1 className="about_taital">About Our company</h1>
              <p className="about_text">consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitationconsectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation</p>
              <div className="read_bt"><a href="#">Read More<span className="arrow_icon"><i className="fa fa-arrow-right" aria-hidden="true"></i></span></a></div>
            </div>
          </div>
          <div className="col-md-6 padding_right0">
            <div className="about_img"><img src="/images/about-img.png" alt="About" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
