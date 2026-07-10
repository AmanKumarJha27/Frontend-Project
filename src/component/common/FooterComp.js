import React from "react";
import flickr1 from "../../assets/extra-images/flickr1.jpg";
import flickr2 from "../../assets/extra-images/flickr2.jpg";
import flickr3 from "../../assets/extra-images/flickr3.jpg";
import flickr4 from "../../assets/extra-images/flickr4.jpg";
import flickr5 from "../../assets/extra-images/flickr5.jpg";
import flickr6 from "../../assets/extra-images/flickr6.jpg";

function FooterComp() {
  return (
    <footer className="iq_footer_bg">
      <div className="container">
        <div className="row">
          <div className="col-md-3 col-sm-6">
            <div className="iq_uni_title">
              <h4>
                university of <span>education</span>
              </h4>

              <p>
                Lorem ipsum dolor sit amet elit, sed do eiusmod tempor
                incididunt ut labore et dolore .
              </p>
              <ul>
                <li>
                  <span>Moday - Friday</span> 08:00- 05:00
                </li>
                <li>
                  <span>Saturday</span> Closed
                </li>
                <li>
                  <span>Sunday</span> Closed
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="widget widget_archive">
              <h5 className="widget-title">
                <span>Our</span> Services
              </h5>

              <ul>
                <li>
                  <a href="#">Safety & Risk Management</a>
                </li>
                <li>
                  <a href="#">Facilities Services</a>
                </li>
                <li>
                  <a href="#">University Police</a>
                </li>
                <li>
                  <a href="#">Campus Planning</a>
                </li>
                <li>
                  <a href="#">Mail Services</a>
                </li>
                <li>
                  <a href="#">Facilities IT</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="widget widget-flickr">
              <h5 className="widget-title">
                <span>Our</span> Photo
              </h5>

              <div className="flickr-wrap">
                <a className="flickrbadges" href="#">
                  <img src={flickr1} alt="" />
                </a>
                <a className="flickrbadges" href="#">
                  <img src={flickr2} alt="" />
                </a>
                <a className="flickrbadges" href="#">
                  <img src={flickr3} alt="" />
                </a>
                <a className="flickrbadges" href="#">
                  <img src={flickr4} alt="" />
                </a>
                <a className="flickrbadges" href="#">
                  <img src={flickr5} alt="" />
                </a>
                <a className="flickrbadges" href="#">
                  <img src={flickr6} alt="" />
                </a>
                <a className="flickrbadges" href="#">
                  <img src={flickr4} alt="" />
                </a>
                <a className="flickrbadges" href="#">
                  <img src={flickr5} alt="" />
                </a>
                <a className="flickrbadges" href="#">
                  <img src={flickr6} alt="" />
                </a>
              </div>
            </div>
          </div>

          <div className="col-md-3 col-sm-6">
            <div className="widget iq_footer_newsletter">
              <h5 className="widget-title">
                <span>Our</span> Newsletter
              </h5>

              <p>
                Lorem ipsum dolor sit amet elit, sed do eiusmod tempor
                incididunt ut labore et dolore .
              </p>
              <form className="iq-input">
                <input placeholder="Search ..." type="text" />
                <label className="iq-input-icon">
                  <input type="submit" />
                </label>
              </form>

              <h5 className="widget-title border-none">
                <span>Our</span> Connected
              </h5>

              <ul className="iq_footer_social">
                <li>
                  <a href="#">
                    <i className="fa fa-facebook"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa fa-twitter"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa fa-facebook"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fa fa-pinterest"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default FooterComp;