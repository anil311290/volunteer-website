import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../../components/imageWithBasePath";
import NavLinks from "../../common/nav";

const Home13Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const onHandleMobileMenu = () => {
    var root = document.getElementsByTagName("html")[0];
    root.classList.add("menu-opened");
  };
  const onhandleCloseMenu = () => {
    var root = document.getElementsByTagName("html")[0];
    root.classList.remove("menu-opened");
  };
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  return (
    <div>
      {" "}
      {/* Header */}
      <header className={`header header-custom header-fixed header-ten home-care-header ${isScrolled ? ' header-space pharmacy-header' : ''}`}>
        <div className="header-top-wrap">
          <div className="container">
            <div className="header-top-bar">
              <ul className="header-contact m-0 p-0">
                <li>
                  <i className="fa-solid fa-envelope" />
                  buddii@example.com
                </li>
                <li>
                  <i className="fa-solid fa-location-dot" />
                  Central London, London, United Kingdom
                </li>
              </ul>
              <ul className="social-icon m-0 p-0">
                <li>
                  <Link to="#">
                    <i className="fa-brands fa-instagram" />
                  </Link>
                  <Link to="#">
                    <i className="fa-brands fa-twitter" />
                  </Link>
                  <Link to="#">
                    <i className="fa-brands fa-facebook" />
                  </Link>
                  <Link to="#">
                    <i className="fa-brands fa-linkedin" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="container">
          <nav className="navbar navbar-expand-lg header-nav">
            <div className="navbar-header">
              <Link id="mobile_btn" to="#" onClick={() => onHandleMobileMenu()}>
                <span className="bar-icon">
                  <span />
                  <span />
                  <span />
                </span>
              </Link>
              <Link to="/" className="navbar-brand logo">
                <ImageWithBasePath
                  src="assets/img/logo.png"
                  className="img-fluid"
                  alt="Logo"
                />
              </Link>
            </div>
            <div className="main-menu-wrapper">
              <div className="menu-header">
                <Link to="/" className="menu-logo">
                  <ImageWithBasePath
                    src="assets/img/logo.png"
                    className="img-fluid"
                    alt="Logo"
                  />
                </Link>
                <Link
                  id="menu_close"
                  className="menu-close"
                  to="#"
                  onClick={() => onhandleCloseMenu()}
                >
                  <i className="fas fa-times" />
                </Link>
              </div>
              <ul className="main-nav">
                <NavLinks />
              </ul>
            </div>
          </nav>
        </div>
      </header>
      {/* /Header */}
    </div>
  );
};

export default Home13Header;
