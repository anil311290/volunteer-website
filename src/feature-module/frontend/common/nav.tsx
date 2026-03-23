import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

const NavLinks: React.FC = () => {
  const [isSideMenufour, setSideMenufour] = useState("");
  const [isSideMenuDashboard, setSideMenuDashboard] = useState("");
  // Rest of your code that uses pathnames
  const Location = useLocation()
  const pathnames = Location.pathname;

  const url = pathnames.split("/").slice(0, -1).join("/");
  const onhandleCloseMenu = () => {
    const root = document.getElementsByTagName("html")[0];
    root.classList.remove("menu-opened");
  };

  const toggleSidebarfour = (value: string) => {
    setSideMenufour(value);
  };

  const toggleSidebarDashboard = (value: string) => {
    setSideMenuDashboard(value);
  };

  return (
    <>
      <li
        className={`has-submenu megamenu  ${pathnames.includes("index") || pathnames.includes("home")
          ? "active"
          : ""
          }`}
      >
        <Link
          to="/" >
          Home
        </Link>

      </li>
      <li
        className={`has-submenu megamenu  ${pathnames.includes("aboutus")
          ? "active"
          : ""
          }`}
      >
        <Link
          to="/pages/aboutus" >
          About Us
        </Link>

      </li>
      <li
        className={`has-submenu megamenu  ${pathnames.includes("services")
          ? "active"
          : ""
          }`}
      >
        <Link
          to="#" >
          Services
        </Link>

      </li>
      <li
        className={`has-submenu megamenu  ${pathnames.includes("blogs")
          ? "active"
          : ""
          }`}
      >
        <Link
          to="/blog/blog-list" >
          Blogs
        </Link>

      </li>

      <li
        className={`has-submenu megamenu  ${pathnames.includes("hospitals")
          ? "active"
          : ""
          }`}
      >
        <Link
          to="/pages/hospitals" >
          Council
        </Link>

      </li>

      <li
        className={`has-submenu megamenu  ${pathnames.includes("speciality")
          ? "active"
          : ""
          }`}
      >
        <Link
          to="/pages/speciality" >
          Volunteers
        </Link>

      </li>

      <li
        className={`has-submenu megamenu  ${pathnames.includes("contactus")
          ? "active"
          : ""
          }`}
      >
        <Link
          to="/pages/contactus" >
          Contact Us
        </Link>

      </li>


      {/* <li
        className={`has-submenu megamenu  ${pathnames.includes("volunteer-dashboard")
          ? "active"
          : ""
          }`}
      >
        <Link
          to="/doctor/doctor-dashboard" >
          Volunteer Dashboard
        </Link>

      </li>
      <li
        className={`has-submenu megamenu  ${pathnames.includes("elderly-dashboard")
          ? "active"
          : ""
          }`}
      >
        <Link
          to="/patient/dashboard" >
          Elderly Dashboard
        </Link>

      </li> */}
      <li className={`has-submenu ${pathnames.includes("doctor-dashboard") || pathnames.includes("patient/dashboard") || pathnames.includes("volunteer-dashboard") || pathnames.includes("elderly-dashboard")
        ? "active"
        : ""
        }`}>
        <Link
          to="#"
          className={isSideMenuDashboard == "dashboard" ? "subdrop" : ""}
          onClick={() =>
            toggleSidebarDashboard(isSideMenuDashboard == "dashboard" ? "" : "dashboard")
          }
          onMouseEnter={() =>
            toggleSidebarDashboard(isSideMenuDashboard == "dashboard" ? "" : "dashboard")
          }
        >
          Dashboard <i className="fas fa-chevron-down" />
        </Link>
        {isSideMenuDashboard == "dashboard" ? (
          <ul
            className={`${isSideMenuDashboard == "dashboard" ? "submenu d-block" : "submenu"}`}
          >
            <li
              className={pathnames.includes("doctor-dashboard") ? "active" : ""}
            >
              <Link
                to="/doctor/doctor-dashboard"
                onClick={() => onhandleCloseMenu()}
              >
                Volunteer Dashboard
              </Link>
            </li>
            <li
              className={pathnames.includes("patient/dashboard") ? "active" : ""}
            >
              <Link
                to="/patient/dashboard"
                onClick={() => onhandleCloseMenu()}
              >
                Elderly Dashboard
              </Link>
            </li>
          </ul>
        ) : (
          ""
        )}
      </li>

      <li className={`has-submenu ${url.includes("/registration") ? "active" : ""}`}>
        <Link
          to="#"
          className={isSideMenufour == "registration" ? "subdrop" : ""}
          onClick={() =>
            toggleSidebarfour(isSideMenufour == "registration" ? "" : "registration")
          }
          onMouseEnter={() =>
            toggleSidebarfour(isSideMenufour == "registration" ? "" : "registration")
          }
        >
          Registration <i className="fas fa-chevron-down" />
        </Link>
        {isSideMenufour == "registration" ? (
          <ul
            className={`${isSideMenufour == "registration" ? "submenu d-block" : "submenu"}`}
          >
            <li
              className={pathnames.includes("volunteer-registration") ? "active" : ""}
            >
              <Link
                to="/pages/doctor-signup"
                onClick={() => onhandleCloseMenu()}
              >
                Volunteer Registration
              </Link>
            </li>
            <li
              className={pathnames.includes("council-registration") ? "active" : ""}
            >
              <Link
                to="/pages/doctor-signup"
                onClick={() => onhandleCloseMenu()}
              >
                Council Registration
              </Link>
            </li>
            <li
              className={pathnames.includes("care-provider-registration") ? "active" : ""}
            >
              <Link
                to="/pages/doctor-signup"
                onClick={() => onhandleCloseMenu()}
              >
                Care Provider Registration
              </Link>
            </li>
            <li
              className={pathnames.includes("corporate-registration") ? "active" : ""}
            >
              <Link
                to="/pages/doctor-signup"
                onClick={() => onhandleCloseMenu()}
              >
                Corporate Registration
              </Link>
            </li>
          </ul>
        ) : (
          ""
        )}
      </li>
    </>
  );
};

export default NavLinks;
