import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/images/logo.jpg";

function HeaderComp() {
  return (
    <header className="iq_header_1">
      <div className="container">
        <div className="iq_logo">
          <Link to="/">
            <img src={logo} alt="Iqoniq Themes" />
          </Link>
        </div>

        <div className="iq_ui_element">
          <div className="iq_top_strip">
            <div className="iq_top_contact pull-left">
              <a href="#"> Call us : +01 123 456</a>
              <a href="#"> Email : info@info.com</a>
            </div>
            <div className="iq_time_wrap pull-right">
              <i className="fa fa-clock-o"></i> Mon - Sat : 09:00 am - 05:30
              pm{" "}
            </div>
          </div>

          <div className="navigation-wrapper pull-left">
            <div className="navigation pull-left">
              <ul>
                <li className="active">
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/about">About Us</Link>
                </li>
                <li>
                  <a href="#">Courses</a>
                  <ul className="children">
                    <li>
                      <a href="course-detail.html">course detail</a>
                    </li>
                    <li>
                      <a href="courses-small.html">Courses Small</a>
                    </li>
                    <li>
                      <a href="our-courses-list.html">Our Courses List</a>
                    </li>
                    <li>
                      <a href="our-courses.html">Our Courses</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="#">Blog</a>
                  <ul className="children">
                    <li>
                      <a href="blog-large.html">Blog Large</a>
                    </li>
                    <li>
                      <a href="blog-medium.html">blog medium</a>
                    </li>
                    <li>
                      <a href="blog-small.html">Blog small</a>
                    </li>
                    <li>
                      <a href="blog-detail.html">Blog Detail</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="#">Event</a>
                  <ul className="children">
                    <li>
                      <a href="event-detail.html">Event Detail</a>
                    </li>
                    <li>
                      <a href="event-calender.html">Even Calender</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="#">Staff</a>
                  <ul className="children">
                    <li>
                      <Link to="http://localhost:3001/contactlist" >Contact Us list</Link>
                    </li>
                    <li>
                      <a href="staff-detail.html">Staff Detail</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="#">Gallery</a>
                  <ul className="children">
                    <li>
                      <a href="gallery-medium.html">Gallery medium</a>
                    </li>
                    <li>
                      <a href="gallery-small.html">Gallery small</a>
                    </li>
                    <li>
                      <a href="gallery-mesnory.html">Masonry Gallery</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link to="/contact">Countact Us</Link>
                </li>
              </ul>
            </div>

            <div id="mg-responsive-navigation" className="dl-menuwrapper">
              <button className="dl-trigger">Open Menu</button>
              <ul className="dl-menu">
                <li className="menu-item mg-parent-menu">
                  <Link to="/">home</Link>
                </li>
                <li>
                  <Link to="/about">About us</Link>
                </li>
                <li className="menu-item mg-parent-menu">
                  <a href="#">course</a>
                  <ul className="dl-submenu">
                    <li>
                      <a href="course-detail.html">course detail</a>
                    </li>
                    <li>
                      <a href="courses-small.html">Courses Small</a>
                    </li>
                    <li>
                      <a href="our-courses-list.html">Our Courses List</a>
                    </li>
                    <li>
                      <a href="our-courses.html">Our Courses</a>
                    </li>
                  </ul>
                </li>
                <li className="menu-item mg-parent-menu">
                  <a href="#">Blog</a>
                  <ul className="dl-submenu">
                    <li>
                      <a href="blog-large.html">Blog Large</a>
                    </li>
                    <li>
                      <a href="blog-medium.html">blog medium</a>
                    </li>
                    <li>
                      <a href="blog-small.html">Blog small</a>
                    </li>
                    <li>
                      <a href="blog-detail.html">Blog Detail</a>
                    </li>
                  </ul>
                </li>
                <li className="menu-item mg-parent-menu">
                  <a href="#">Event</a>
                  <ul className="dl-submenu">
                    <li>
                      <a href="event-detail.html">Event Detail</a>
                    </li>
                    <li>
                      <a href="event-calender.html">Even Calender</a>
                    </li>
                  </ul>
                </li>
                <li className="menu-item mg-parent-menu">
                  <a href="#">Staff</a>
                  <ul className="dl-submenu">
                    <li>
                      <a href="our-teachers.html">Our Staff</a>
                    </li>
                    <li>
                      <a href="staff-detail.html">Staff Detail</a>
                    </li>
                  </ul>
                </li>
                <li className="menu-item mg-parent-menu">
                  <a href="#">Gallery</a>
                  <ul className="dl-submenu">
                    <li>
                      <a href="gallery-medium.html">Gallery medium</a>
                    </li>
                    <li>
                      <a href="gallery-small.html">Gallery small</a>
                    </li>
                    <li>
                      <a href="gallery-mesnory.html">Masonry Gallery</a>
                    </li>
                  </ul>
                </li>
                <li className="menu-item mg-parent-menu">
                  <Link to="/contact">contact us</Link>
                </li>
              </ul>
            </div>

            <div className="iq_search pull-right">
              <button data-toggle="modal" data-target="#search-box">
                <i className="fa fa-search"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
export default HeaderComp;