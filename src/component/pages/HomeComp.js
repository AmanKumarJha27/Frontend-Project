import React, { useEffect } from "react";
import { Link } from "react-router-dom";
// import HeaderComp from "../common/HeaderComp";
// import FooterComp from "../common/FooterComp";

import brand1 from "../../assets/extra-images/brand1.png";
import brand2 from "../../assets/extra-images/brand2.png";
import brand3 from "../../assets/extra-images/brand3.png";
import brand4 from "../../assets/extra-images/brand4.png";
import brand5 from "../../assets/extra-images/brand5.png";
import brand6 from "../../assets/extra-images/brand6.png";

import slider1 from "../../assets/extra-images/banner-01.jpg";
import slider2 from "../../assets/extra-images/banner-02.jpg";
import slider3 from "../../assets/extra-images/banner-03.jpg";

function HomeComp() {
  useEffect(() => {
    let checks = 0;
    const maxChecks = 50; // ~5s wait (50 * 100ms)
    const interval = setInterval(() => {
      checks += 1;
      const $ = window.$;
      if ($ && $.fn && $.fn.slick && $(".slider").length) {
        if (!$(".slider").hasClass("slick-initialized")) {
          $(".slider").slick({
            dots: true,
            arrows: true,
            autoplay: true,
            autoplaySpeed: 3000,
          });
        }
        clearInterval(interval);
      } else if (checks >= maxChecks) {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);
  return (
    <div>
      <div className="iq_banner">
        <ul className="slider">
          <li className="">
            {/* <!--Banner Thumb START--> */}
            <a href="#" data-rel="prettyphoto[]" target="_blank">
              <img src={slider1} alt="Image here" />
              <div className="iq-caption-wrapper text-left">
                <div className="iq_banner_caption container">
                  <div className="iq-caption">
                    <div className="iq-caption-title">
                      The Best Learning Institution
                    </div>
                    <div className="iq-caption-text">
                      welcome to our university
                    </div>
                    <div className="iq-caption-contant">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
                    </div>
                    <div className="iq_link_1">Read More</div>
                  </div>
                </div>
              </div>
            </a>
            {/* <!--Banner Thumb End--> */}
          </li>
          <li className="">
            {/* <!--Banner Thumb START--> */}
            <a href="#" data-rel="prettyphoto[]" target="_blank">
              <img src={slider2} alt="Image here" />
              <div className="iq-caption-wrapper text-center">
                <div className="iq_banner_caption container">
                  <div className="iq-caption">
                    <div className="iq-caption-title">
                      The Best Learning Institution
                    </div>
                    <div className="iq-caption-text">
                      welcome to our university
                    </div>
                    <div className="iq-caption-contant">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
                    </div>
                    <div className="iq_link_1">Read More</div>
                  </div>
                </div>
              </div>
            </a>
            {/* <!--Banner Thumb End--> */}
          </li>
          <li className="">
            {/* <!--Banner Thumb START--> */}
            <a href="#" data-rel="prettyphoto[]" target="_blank">
              <img src={slider3} alt="Image here" />
              <div className="iq-caption-wrapper text-right">
                <div className="iq_banner_caption container">
                  <div className="iq-caption">
                    <div className="iq-caption-title">
                      The Best Learning Institution
                    </div>
                    <div className="iq-caption-text">
                      welcome to our university
                    </div>
                    <div className="iq-caption-contant">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
                    </div>
                    <div className="iq_link_1">Read More</div>
                  </div>
                </div>
              </div>
            </a>
            {/* <!--Banner Thumb End--> */}
          </li>
        </ul>
      </div>
    </div>
  );
}

export default HomeComp;