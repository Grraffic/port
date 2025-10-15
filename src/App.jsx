import "./App.css";
import { useEffect } from "react";
import initFtcoAnimate from "./ftco-animate";

function App() {
  useEffect(() => {
    // initialize ftco animations after components mount so elements exist
    try {
      initFtcoAnimate && initFtcoAnimate();
    } catch {
      // fail silently - animations are non-critical
    }
  }, []);
  return (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-dark ftco_navbar ftco-navbar-light site-navbar-target"
        id="ftco-navbar"
      >
        <div className="container">
          <a className="navbar-brand" href="index.html">
            Author<span>.</span>
          </a>
          <button
            className="navbar-toggler js-fh5co-nav-toggle fh5co-nav-toggle"
            type="button"
            data-toggle="collapse"
            data-target="#ftco-nav"
            aria-controls="ftco-nav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="oi oi-menu" /> Menu
          </button>
          <div className="collapse navbar-collapse" id="ftco-nav">
            <ul className="navbar-nav nav ml-auto">
              <li className="nav-item">
                <a href="#home-section" className="nav-link">
                  <span>Home</span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#about-section" className="nav-link">
                  <span>About</span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#chapter-section" className="nav-link">
                  <span>Chapter</span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#testimonial-section" className="nav-link">
                  <span>Reviews</span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#projects-section" className="nav-link">
                  <span>My Books</span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#author-section" className="nav-link">
                  <span>Author</span>
                </a>
              </li>
              <li className="nav-item">
                <a href="#contact-section" className="nav-link">
                  <span>Contact</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <section className="hero-wrap js-fullheight">
        <div className="overlay" />
        <div className="container-fluid px-0">
          <div className="row d-md-flex no-gutters slider-text align-items-center js-fullheight justify-content-end">
            <img
              className="one-third js-fullheight align-self-end order-md-last img-fluid"
              src="/asset/images/undraw_book_lover_mkck.svg"
              alt=""
            />
            <div className="one-forth d-flex align-items-center ftco-animate js-fullheight">
              <div className="text mt-5">
                <span className="subheading">Best Seller Book Of The Week</span>
                <h1>Clue Of The Wooden Cottage</h1>
                <p>
                  A small river named Duden flows by their place and supplies it
                  with the necessary regelialia. It is a paradisematic country,
                  in which roasted parts of sentences fly into your mouth.
                </p>
                <p>
                  <a href="#" className="btn btn-primary py-3 px-4">
                    Buy Now For $22.78
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="ftco-section ftco-no-pb ftco-partner">
        <div className="container">
          <div className="row">
            <div className="col-md-12 col-lg ftco-animate">
              <a href="#" className="partner d-flex justify-content-center">
                <img
                  src="/asset/images/partner-1.png"
                  className="img-fluid"
                  alt="Colorlib Template"
                />
              </a>
            </div>
            <div className="col-md-12 col-lg ftco-animate">
              <a href="#" className="partner d-flex justify-content-center">
                <img
                  src="/asset/images/partner-2.png"
                  className="img-fluid"
                  alt="Colorlib Template"
                />
              </a>
            </div>
            <div className="col-md-12 col-lg ftco-animate">
              <a href="#" className="partner d-flex justify-content-center">
                <img
                  src="/asset/images/partner-3.png"
                  className="img-fluid"
                  alt="Colorlib Template"
                />
              </a>
            </div>
            <div className="col-md-12 col-lg ftco-animate">
              <a href="#" className="partner d-flex justify-content-center">
                <img
                  src="/asset/images/partner-4.png"
                  className="img-fluid"
                  alt="Colorlib Template"
                />
              </a>
            </div>
            <div className="col-md-12 col-lg ftco-animate">
              <a href="#" className="partner d-flex justify-content-center">
                <img
                  src="/asset/images/partner-5.png"
                  className="img-fluid"
                  alt="Colorlib Template"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="ftco-about img ftco-section" id="about-section">
        <div className="container">
          <div className="row d-flex no-gutters">
            <div className="col-md-6 col-lg-6 d-flex">
              <div className="img-about img d-flex align-items-stretch">
                <div className="overlay" />
                <div
                  className="img d-flex align-self-stretch align-items-center"
                  style={{ backgroundImage: "url(/asset/images/bg_1.jpg)" }}
                ></div>
              </div>
            </div>
            <div className="col-md-6 col-lg-6 pl-md-5">
              <div className="row justify-content-start pb-3">
                <div className="col-md-12 heading-section ftco-animate">
                  <h2 className="mb-4">About The Book</h2>
                  <p>
                    A small river named Duden flows by their place and supplies
                    it with the necessary regelialia. It is a paradisematic
                    country, in which roasted parts of sentences fly into your
                    mouth.
                  </p>
                  <div className="text-about">
                    <h4>Award achievements</h4>
                    <p>
                      Far far away, behind the word mountains, far from the
                      countries Vokalia and Consonantia, there live the blind
                      texts. Separated they live in Bookmarksgrove right at the
                      coast of the Semantics, a large language ocean.
                    </p>
                    <h4>Read On Any Devices</h4>
                    <p>
                      Separated they live in Bookmarksgrove right at the coast
                      of the Semantics, a large language ocean.
                    </p>
                    <h4>Very High Resolution</h4>
                    <p>
                      Far far away, behind the word mountains, far from the
                      countries Vokalia and Consonantia, there live the blind
                      texts.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="ftco-section ftco-no-pt ftco-no-pb ftco-counter img"
        id="section-counter"
      >
        <div className="container">
          <div className="row d-md-flex align-items-center align-items-stretch">
            <div className="col-md d-flex justify-content-center counter-wrap ftco-animate">
              <div className="block-18 bg-light">
                <div className="text">
                  <strong className="number" data-number={1100}>
                    0
                  </strong>
                  <span>Copies Sold</span>
                </div>
              </div>
            </div>
            <div className="col-md d-flex justify-content-center counter-wrap ftco-animate">
              <div className="block-18 bg-light">
                <div className="text">
                  <strong className="number" data-number={1200}>
                    0
                  </strong>
                  <span>Copies Released</span>
                </div>
              </div>
            </div>
            <div className="col-md d-flex justify-content-center counter-wrap ftco-animate">
              <div className="block-18 bg-light">
                <div className="text">
                  <strong className="number" data-number={340}>
                    0
                  </strong>
                  <span>Cup Of Coffee</span>
                </div>
              </div>
            </div>
            <div className="col-md d-flex justify-content-center counter-wrap ftco-animate">
              <div className="block-18 bg-light">
                <div className="text">
                  <strong className="number" data-number={12000}>
                    0
                  </strong>
                  <span>Happy Readers</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="ftco-section ftco-no-pb ftco-no-pt"
        id="chapter-section"
      >
        <div className="container">
          <div className="row justify-content-center py-5 mt-5">
            <div className="col-md-12 heading-section text-center ftco-animate">
              <h2 className="mb-4">What's Inside The Book</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-md-3 mb-4">
              <nav id="navi">
                <ul>
                  <li>
                    <a href="#page-1">Title page</a>
                  </li>
                  <li>
                    <a href="#page-2">Copyright</a>
                  </li>
                  <li>
                    <a href="#page-3">Table of contents</a>
                  </li>
                  <li>
                    <a href="#page-4">Dedication</a>
                  </li>
                  <li>
                    <a href="#page-5">Foreword</a>
                  </li>
                  <li>
                    <a href="#page-6">Prologue</a>
                  </li>
                  <li>
                    <a href="#page-7">Epilogue</a>
                  </li>
                  <li>
                    <a href="#page-8">Epigraph</a>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="col-md-9">
              <div id="page-1" className="page bg-light one">
                <h2 className="heading">Title Page</h2>
                <p>
                  On her way she met a copy. The copy warned the Little Blind
                  Text, that where it came from it would have been rewritten a
                  thousand times and everything that was left from its origin
                  would be the word "and" and the Little Blind Text should turn
                  around and return to its own, safe country. But nothing the
                  copy said could convince her and so it didn’t take long until
                  a few insidious Copy Writers ambushed her, made her drunk with
                  Longe and Parole and dragged her into their agency, where they
                  abused her for their.
                </p>
              </div>
              <div id="page-2" className="page bg-light two">
                <h2 className="heading">Copyright</h2>
                <p>
                  On her way she met a copy. The copy warned the Little Blind
                  Text, that where it came from it would have been rewritten a
                  thousand times and everything that was left from its origin
                  would be the word "and" and the Little Blind Text should turn
                  around and return to its own, safe country. But nothing the
                  copy said could convince her and so it didn’t take long until
                  a few insidious Copy Writers ambushed her, made her drunk with
                  Longe and Parole and dragged her into their agency, where they
                  abused her for their.
                </p>
              </div>
              <div id="page-3" className="page bg-light three">
                <h2 className="heading">Table of Contents</h2>
                <p>
                  On her way she met a copy. The copy warned the Little Blind
                  Text, that where it came from it would have been rewritten a
                  thousand times and everything that was left from its origin
                  would be the word "and" and the Little Blind Text should turn
                  around and return to its own, safe country. But nothing the
                  copy said could convince her and so it didn’t take long until
                  a few insidious Copy Writers ambushed her, made her drunk with
                  Longe and Parole and dragged her into their agency, where they
                  abused her for their.
                </p>
              </div>
              <div id="page-4" className="page bg-light four">
                <h2 className="heading">Dedication</h2>
                <p>
                  On her way she met a copy. The copy warned the Little Blind
                  Text, that where it came from it would have been rewritten a
                  thousand times and everything that was left from its origin
                  would be the word "and" and the Little Blind Text should turn
                  around and return to its own, safe country. But nothing the
                  copy said could convince her and so it didn’t take long until
                  a few insidious Copy Writers ambushed her, made her drunk with
                  Longe and Parole and dragged her into their agency, where they
                  abused her for their.
                </p>
              </div>
              <div id="page-5" className="page bg-light five">
                <h2 className="heading">Foreword</h2>
                <p>
                  On her way she met a copy. The copy warned the Little Blind
                  Text, that where it came from it would have been rewritten a
                  thousand times and everything that was left from its origin
                  would be the word "and" and the Little Blind Text should turn
                  around and return to its own, safe country. But nothing the
                  copy said could convince her and so it didn’t take long until
                  a few insidious Copy Writers ambushed her, made her drunk with
                  Longe and Parole and dragged her into their agency, where they
                  abused her for their.
                </p>
              </div>
              <div id="page-6" className="page bg-light six">
                <h2 className="heading">Prologue</h2>
                <p>
                  On her way she met a copy. The copy warned the Little Blind
                  Text, that where it came from it would have been rewritten a
                  thousand times and everything that was left from its origin
                  would be the word "and" and the Little Blind Text should turn
                  around and return to its own, safe country. But nothing the
                  copy said could convince her and so it didn’t take long until
                  a few insidious Copy Writers ambushed her, made her drunk with
                  Longe and Parole and dragged her into their agency, where they
                  abused her for their.
                </p>
              </div>
              <div id="page-7" className="page bg-light seven">
                <h2 className="heading">Epilogue</h2>
                <p>
                  On her way she met a copy. The copy warned the Little Blind
                  Text, that where it came from it would have been rewritten a
                  thousand times and everything that was left from its origin
                  would be the word "and" and the Little Blind Text should turn
                  around and return to its own, safe country. But nothing the
                  copy said could convince her and so it didn’t take long until
                  a few insidious Copy Writers ambushed her, made her drunk with
                  Longe and Parole and dragged her into their agency, where they
                  abused her for their.
                </p>
              </div>
              <div id="page-8" className="page bg-light eight">
                <h2 className="heading">Epigraph</h2>
                <p>
                  On her way she met a copy. The copy warned the Little Blind
                  Text, that where it came from it would have been rewritten a
                  thousand times and everything that was left from its origin
                  would be the word "and" and the Little Blind Text should turn
                  around and return to its own, safe country. But nothing the
                  copy said could convince her and so it didn’t take long until
                  a few insidious Copy Writers ambushed her, made her drunk with
                  Longe and Parole and dragged her into their agency, where they
                  abused her for their.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="ftco-section ftco-no-pt">
        <div className="container">
          <div className="row justify-content-center py-5 mt-5">
            <div className="col-md-5 heading-section text-center ftco-animate">
              <span className="subheading">Services</span>
              <h2 className="mb-4">Services</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-md-4 text-center d-flex ftco-animate">
              <div className="services-1 bg-light">
                <span className="icon">
                  <i className="flaticon-user-experience" />
                </span>
                <div className="desc">
                  <h3 className="mb-5">Experience</h3>
                  <p>
                    A small river named Duden flows by their place and supplies
                    it with the necessary regelialia.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 text-center d-flex ftco-animate">
              <div className="services-1 bg-light">
                <span className="icon">
                  <i className="flaticon-network" />
                </span>
                <div className="desc">
                  <h3 className="mb-5">Marketing Goals</h3>
                  <p>
                    A small river named Duden flows by their place and supplies
                    it with the necessary regelialia.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 text-center d-flex ftco-animate">
              <div className="services-1 bg-light">
                <span className="icon">
                  <i className="flaticon-innovation" />
                </span>
                <div className="desc">
                  <h3 className="mb-5">Targetting Vission</h3>
                  <p>
                    A small river named Duden flows by their place and supplies
                    it with the necessary regelialia.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="ftco-section testimony-section ftco-no-pb"
        id="testimonial-section"
      >
        <div
          className="img img-bg border"
          style={{ backgroundImage: "url(/asset/images/bg_4.jpg)" }}
        />
        <div className="overlay" />
        <div className="container">
          <div className="row justify-content-center mb-5">
            <div className="col-md-12 text-center heading-section heading-section-white ftco-animate">
              <span className="subheading">Testimonial</span>
              <h2 className="mb-3">Kinds Words From Customers</h2>
            </div>
          </div>
          <div className="row ftco-animate">
            <div className="col-md-12">
              <div className="carousel-testimony owl-carousel ftco-owl">
                <div className="item">
                  <div className="testimony-wrap py-4">
                    <div className="icon d-flex align-items-center justify-content-center">
                      <span className="fa fa-quote-left" />
                    </div>
                    <div className="text">
                      <p className="mb-4">
                        Far far away, behind the word mountains, far from the
                        countries Vokalia and Consonantia, there live the blind
                        texts.
                      </p>
                      <div className="d-flex align-items-center">
                        <div
                          className="user-img"
                          style={{
                            backgroundImage: "url(/asset/images/person_1.jpg)",
                          }}
                        />
                        <div className="pl-3">
                          <p className="name">Roger Scott</p>
                          <span className="position">Marketing Manager</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="testimony-wrap py-4">
                    <div className="icon d-flex align-items-center justify-content-center">
                      <span className="fa fa-quote-left" />
                    </div>
                    <div className="text">
                      <p className="mb-4">
                        Far far away, behind the word mountains, far from the
                        countries Vokalia and Consonantia, there live the blind
                        texts.
                      </p>
                      <div className="d-flex align-items-center">
                        <div
                          className="user-img"
                          style={{
                            backgroundImage: "url(/asset/images/person_2.jpg)",
                          }}
                        />
                        <div className="pl-3">
                          <p className="name">Roger Scott</p>
                          <span className="position">Marketing Manager</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="testimony-wrap py-4">
                    <div className="icon d-flex align-items-center justify-content-center">
                      <span className="fa fa-quote-left" />
                    </div>
                    <div className="text">
                      <p className="mb-4">
                        Far far away, behind the word mountains, far from the
                        countries Vokalia and Consonantia, there live the blind
                        texts.
                      </p>
                      <div className="d-flex align-items-center">
                        <div
                          className="user-img"
                          style={{
                            backgroundImage: "url(/asset/images/person_3.jpg)",
                          }}
                        />
                        <div className="pl-3">
                          <p className="name">Roger Scott</p>
                          <span className="position">Marketing Manager</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="testimony-wrap py-4">
                    <div className="icon d-flex align-items-center justify-content-center">
                      <span className="fa fa-quote-left" />
                    </div>
                    <div className="text">
                      <p className="mb-4">
                        Far far away, behind the word mountains, far from the
                        countries Vokalia and Consonantia, there live the blind
                        texts.
                      </p>
                      <div className="d-flex align-items-center">
                        <div
                          className="user-img"
                          style={{
                            backgroundImage: "url(/asset/images/person_1.jpg)",
                          }}
                        />
                        <div className="pl-3">
                          <p className="name">Roger Scott</p>
                          <span className="position">Marketing Manager</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="item">
                  <div className="testimony-wrap py-4">
                    <div className="icon d-flex align-items-center justify-content-center">
                      <span className="fa fa-quote-left" />
                    </div>
                    <div className="text">
                      <p className="mb-4">
                        Far far away, behind the word mountains, far from the
                        countries Vokalia and Consonantia, there live the blind
                        texts.
                      </p>
                      <div className="d-flex align-items-center">
                        <div
                          className="user-img"
                          style={{
                            backgroundImage: "url(/asset/images/person_2.jpg)",
                          }}
                        />
                        <div className="pl-3">
                          <p className="name">Roger Scott</p>
                          <span className="position">Marketing Manager</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="ftco-section ftco-project" id="projects-section">
        <div className="container">
          <div className="row no-gutters justify-content-center pb-5">
            <div className="col-md-12 heading-section text-center ftco-animate">
              <span className="subheading">Projects</span>
              <h2 className="mb-4">My Other Books</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-md-3">
              <div
                className="project img ftco-animate d-flex justify-content-center align-items-end"
                style={{ backgroundImage: "url(/asset/images/book-1.jpg)" }}
              >
                <div className="overlay" />
                <div className="text p-4">
                  <h3>
                    <a href="#">You Are Your Ony Limit</a>
                  </h3>
                  <span>Romance</span>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div
                className="project img ftco-animate d-flex justify-content-center align-items-end"
                style={{ backgroundImage: "url(/asset/images/book-2.jpg)" }}
              >
                <div className="overlay" />
                <div className="text p-4">
                  <h3>
                    <a href="#">You Are Your Ony Limit</a>
                  </h3>
                  <span>Romance</span>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div
                className="project img ftco-animate d-flex justify-content-center align-items-end"
                style={{ backgroundImage: "url(/asset/images/book-3.jpg)" }}
              >
                <div className="overlay" />
                <div className="text p-4">
                  <h3>
                    <a href="#">You Are Your Ony Limit</a>
                  </h3>
                  <span>Romance</span>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div
                className="project img ftco-animate d-flex justify-content-center align-items-end"
                style={{ backgroundImage: "url(/asset/images/book-4.jpg)" }}
              >
                <div className="overlay" />
                <div className="text p-4">
                  <h3>
                    <a href="#">You Are Your Ony Limit</a>
                  </h3>
                  <span>Romance</span>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div
                className="project img ftco-animate d-flex justify-content-center align-items-end"
                style={{ backgroundImage: "url(/asset/images/book-5.jpg)" }}
              >
                <div className="overlay" />
                <div className="text p-4">
                  <h3>
                    <a href="#">You Are Your Ony Limit</a>
                  </h3>
                  <span>Romance</span>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div
                className="project img ftco-animate d-flex justify-content-center align-items-end"
                style={{ backgroundImage: "url(/asset/images/book-7.jpg)" }}
              >
                <div className="overlay" />
                <div className="text p-4">
                  <h3>
                    <a href="#">You Are Your Ony Limit</a>
                  </h3>
                  <span>Romance</span>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div
                className="project img ftco-animate d-flex justify-content-center align-items-end"
                style={{ backgroundImage: "url(/asset/images/book-6.jpg)" }}
              >
                <div className="overlay" />
                <div className="text p-4">
                  <h3>
                    <a href="#">You Are Your Ony Limit</a>
                  </h3>
                  <span>Romance</span>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div
                className="project img ftco-animate d-flex justify-content-center align-items-end"
                style={{ backgroundImage: "url(/asset/images/book-8.jpg)" }}
              >
                <div className="overlay" />
                <div className="text p-4">
                  <h3>
                    <a href="#">You Are Your Ony Limit</a>
                  </h3>
                  <span>Romance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="ftco-about img ftco-section ftco-no-pt ftco-no-pb"
        id="author-section"
      >
        <div className="container">
          <div className="row d-flex no-gutters">
            <div className="col-md-6 col-lg-6 d-flex">
              <div className="img-about img d-flex align-items-stretch">
                <div className="overlay" />
                <div
                  className="img d-flex align-self-stretch align-items-center"
                  style={{ backgroundImage: "url(/asset/images/about.jpg)" }}
                ></div>
              </div>
            </div>
            <div className="col-md-6 col-lg-6 d-flex">
              <div className="py-md-5 w-100 bg-light px-md-5">
                <div className="py-md-5">
                  <div className="row justify-content-start pb-3">
                    <div className="col-md-12 heading-section ftco-animate">
                      <span className="subheading">
                        Know More About The Author
                      </span>
                      <h2 className="mb-4">Franklin Henderson</h2>
                      <p>
                        A small river named Duden flows by their place and
                        supplies it with the necessary regelialia.
                      </p>
                      <ul className="about-info mt-4 px-md-0 px-2">
                        <li className="d-flex">
                          <span>Name:</span> <span>Franklin Henderson</span>
                        </li>
                        <li className="d-flex">
                          <span>Date of birth:</span>{" "}
                          <span>November 28, 1980</span>
                        </li>
                        <li className="d-flex">
                          <span>Address:</span>{" "}
                          <span>San Francisco CA 97987 USA</span>
                        </li>
                        <li className="d-flex">
                          <span>Zip code:</span> <span>1000</span>
                        </li>
                        <li className="d-flex">
                          <span>Email:</span>{" "}
                          <span>franklinsample@gmail.com</span>
                        </li>
                        <li className="d-flex">
                          <span>Phone: </span> <span>+1-2234-5678-9-0</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="counter-wrap ftco-animate d-flex mt-md-3">
                    <div className="text">
                      <p className="mb-4 btn-custom">
                        <span className="number" data-number={120}>
                          0
                        </span>
                        <span>View All Books</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        className="ftco-section contact-section ftco-no-pb"
        id="contact-section"
      >
        <div className="container">
          <div className="row justify-content-center mb-5 pb-3">
            <div className="col-md-7 heading-section text-center ftco-animate">
              <h2 className="mb-4">Contact Me</h2>
              <p>
                Far far away, behind the word mountains, far from the countries
                Vokalia and Consonantia
              </p>
            </div>
          </div>
          <div className="row d-flex contact-info mb-5">
            <div className="col-md-6 col-lg-3 d-flex ftco-animate">
              <div className="align-self-stretch box text-center p-4 bg-light">
                <div className="icon d-flex align-items-center justify-content-center">
                  <span className="fa fa-map-marker" />
                </div>
                <div>
                  <h3 className="mb-4">Address</h3>
                  <p>198 West 21th Street, Suite 721 New York NY 10016</p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 d-flex ftco-animate">
              <div className="align-self-stretch box text-center p-4 bg-light">
                <div className="icon d-flex align-items-center justify-content-center">
                  <span className="fa fa-phone" />
                </div>
                <div>
                  <h3 className="mb-4">Contact Number</h3>
                  <p>
                    <a href="tel://1234567920">+ 1235 2355 98</a>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 d-flex ftco-animate">
              <div className="align-self-stretch box text-center p-4 bg-light">
                <div className="icon d-flex align-items-center justify-content-center">
                  <span className="fa fa-paper-plane" />
                </div>
                <div>
                  <h3 className="mb-4">Email Address</h3>
                  <p>
                    <a href="mailto:info@yoursite.com">info@yoursite.com</a>
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 d-flex ftco-animate">
              <div className="align-self-stretch box text-center p-4 bg-light">
                <div className="icon d-flex align-items-center justify-content-center">
                  <span className="fa fa-globe" />
                </div>
                <div>
                  <h3 className="mb-4">Website</h3>
                  <p>
                    <a href="#">yoursite.com</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="row no-gutters block-9">
            <div className="col-md-6 order-md-last d-flex">
              <form action="#" className="bg-light p-4 p-md-5 contact-form">
                <div className="form-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Name"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Your Email"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Subject"
                  />
                </div>
                <div className="form-group">
                  <textarea
                    name=""
                    id=""
                    cols={30}
                    rows={7}
                    className="form-control"
                    placeholder="Message"
                    defaultValue={""}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="submit"
                    defaultValue="Send Message"
                    className="btn btn-primary py-3 px-5"
                  />
                </div>
              </form>
            </div>
            <div className="col-md-6 d-flex">
              <div id="map" className="map" />
              {/* <div class="img" style="background-image: url(images/about.jpg);"></div> */}
            </div>
          </div>
        </div>
      </section>
      <footer className="ftco-footer ftco-section">
        <div className="container">
          <div className="row mb-5">
            <div className="col-md">
              <div className="ftco-footer-widget mb-4">
                <h2 className="ftco-heading-2">About</h2>
                <p>
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind texts.
                </p>
                <ul className="ftco-footer-social list-unstyled float-md-left float-lft mt-5">
                  <li className="ftco-animate">
                    <a href="#">
                      <span className="fa fa-twitter" />
                    </a>
                  </li>
                  <li className="ftco-animate">
                    <a href="#">
                      <span className="fa fa-facebook" />
                    </a>
                  </li>
                  <li className="ftco-animate">
                    <a href="#">
                      <span className="fa fa-instagram" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md">
              <div className="ftco-footer-widget mb-4 ml-md-4">
                <h2 className="ftco-heading-2">Links</h2>
                <ul className="list-unstyled">
                  <li>
                    <a href="#">Home</a>
                  </li>
                  <li>
                    <a href="#">About</a>
                  </li>
                  <li>
                    <a href="#">Chapter</a>
                  </li>
                  <li>
                    <a href="#">Reviews</a>
                  </li>
                  <li>
                    <a href="#">Contact</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md">
              <div className="ftco-footer-widget mb-4">
                <h2 className="ftco-heading-2">Services</h2>
                <ul className="list-unstyled">
                  <li>
                    <a href="#">Experience</a>
                  </li>
                  <li>
                    <a href="#">Marketing Goals</a>
                  </li>
                  <li>
                    <a href="#">Targetting Vission</a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md">
              <div className="ftco-footer-widget mb-4">
                <h2 className="ftco-heading-2">Have a Questions?</h2>
                <div className="block-23 mb-3">
                  <ul>
                    <li>
                      <span className="icon fa fa-map-marker" />
                      <span className="text">
                        203 Fake St. Mountain View, San Francisco, California,
                        USA
                      </span>
                    </li>
                    <li>
                      <a href="#">
                        <span className="icon fa fa-phone" />
                        <span className="text">+2 392 3929 210</span>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <span className="icon fa fa-paper-plane" />
                        <span className="text">info@yourdomain.com</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-md-12 text-center">
              <p>
                {/* Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. */}
                Copyright © All rights reserved | This template is made with{" "}
                <i className="fa fa-heart" aria-hidden="true" /> by{" "}
                <a href="https://colorlib.com" target="_blank">
                  Colorlib
                </a>
                {/* Link back to Colorlib can't be removed. Template is licensed under CC BY 3.0. */}
              </p>
            </div>
          </div>
        </div>
      </footer>
      {/* loader */}
      {/* <div id="ftco-loader" className="show fullscreen">
        <svg className="circular" width="48px" height="48px">
          <circle
            className="path-bg"
            cx={24}
            cy={24}
            r={22}
            fill="none"
            strokeWidth={4}
            stroke="#eeeeee"
          />
          <circle
            className="path"
            cx={24}
            cy={24}
            r={22}
            fill="none"
            strokeWidth={4}
            strokeMiterlimit={10}
            stroke="#F96D00"
          />
        </svg>
      </div> */}
    </>
  );
}

export default App;
