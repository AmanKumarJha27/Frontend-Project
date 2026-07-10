import React from "react";
import HeaderComp from "../common/HeaderComp";
import FooterComp from "../common/FooterComp";
import aboutImg from "../../assets/extra-images/about_us.jpg";

function AboutComp() {
  return (
    <>
      <HeaderComp />
      <section className="about-us-section">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-sm-6">
              <div className="text">
                <div className="iq_heading_1 text-left">
                  <h4>
                    Welcome to <span>Education University</span>
                  </h4>
                </div>
                <p>
                  This is Photoshop's version of Lorem Ipsum. Proin gravida nibh
                  vel velit auctor aliquet. Aenean sollicitudin, lorem quis
                  bibendum auctor, nisi elit consequat ipsum, nec sagittis sem
                  nibh id elit. Duis sed odio sit amet nibh vulputate cursus a
                  sit amet mauris. Morbi accumsan ipsum velit. Nam nec tellus a
                  odio tincidunt auctor a ornare odio.{" "}
                </p>
                <ul className="categries-list">
                  <li>
                    <a href="#">Our Mission and Philosophy</a>
                  </li>
                  <li>
                    <a href="#">Our Departments and Programms</a>
                  </li>
                  <li>
                    <a href="#">Why We Are Best</a>
                  </li>
                  <li>
                    <a href="#">Grest Career Outcomes</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 col-sm-6">
              <div className="thumb">
                <img src={aboutImg} alt="about_us" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <FooterComp />
    </>
  );
}

export default AboutComp;