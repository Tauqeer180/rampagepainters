export default function Contact() {
  return (
    <div className="contact_section layout_padding">
      <div className="container">
        <div className="row">
          <div className="col-sm-12">
            <div className="contact_main">
              <h1 className="contact_taital">Get In Touch</h1>
              <form action="/action_page.php">
                <div className="form-group">
                  <input type="text" className="email-bt" placeholder="Name" name="Name" />
                </div>
                <div className="form-group">
                  <input type="text" className="email-bt" placeholder="Email" name="Name" />
                </div>
                <div className="form-group">
                  <input type="text" className="email-bt" placeholder="Phone Numbar" name="Email" />
                </div>
                <div className="form-group">
                  <textarea className="massage-bt" placeholder="Massage" rows={5} id="comment" name="Massage"></textarea>
                </div>
              </form>
              <div className="send_bt"><a href="#">SEND</a></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
