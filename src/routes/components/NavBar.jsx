import { NavLink, Link } from "react-router-dom";
export const NavBar = () => {
  return (
    <>
      {/* <nav className="navbar md:navbar-expand bg-1"> */}
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link to="/" className="navbar-brand" href="#">
            Aplicacion de Enrutamiento
          </Link>
          {/* <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
          >
            <span className="navbar-toggler-icon"></span>
          </button> */}
          <div className="drawer-body mb-2 md:mb-0">
            {/* <div className="collapse navbar-collapse" id="navbarNav"> */}
            {/* <ul className="nav navbar-nav me-auto"> */}
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink to="/" className="nav-link">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/about" className="nav-link">
                  About
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contact" className="nav-link">
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
          {/* 
          <div className="drawer-body mb-2 md:mb-0">
            <ul className="nav navbar-nav me-auto">
              <li className="nav-item">
                <NavLink className="nav-link active" href="/about">
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  className="nav-link active"
                  aria-current="page"
                  href="#"
                >
                  Features
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  className="nav-link active"
                  aria-current="page"
                  href="#"
                >
                  Pricing
                </NavLink>
              </li>
            </ul>
          </div>

          <button
            className="btn-icon navbar-toggler"
            type="button"
            data-bs-toggle="drawer"
            data-bs-target="#navbarDrawer"
            aria-controls="navbarDrawer"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" aria-hidden="true"></span>
          </button>
          <dialog
            className="drawer drawer-end"
            id="navbarDrawer"
            aria-labelledby="navbarDrawerLabel"
          >
            <div className="drawer-header">
              <h5 className="drawer-title" id="navbarDrawerLabel">
                Menu
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="drawer"
                aria-label="Close"
              ></button>
            </div>
            <div className="drawer-body mb-2 md:mb-0">
              <ul className="nav navbar-nav me-auto">
                <li className="nav-item">
                  <NavLink className="nav-link active" href="/about">
                    Home
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    className="nav-link active"
                    aria-current="page"
                    href="#"
                  >
                    Features
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    className="nav-link active"
                    aria-current="page"
                    href="#"
                  >
                    Pricing
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink
                    className="nav-link active"
                    aria-current="page"
                    href="#"
                  >
                    Disabled
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" href="#">
                    Link
                  </NavLink>
                </li>
                <li className="nav-item">
                  <button
                    className="nav-link"
                    type="button"
                    data-bs-toggle="menu"
                    aria-expanded="false"
                  >
                    Menu
                  </button>
                  <div className="menu">
                    <NavLink className="menu-item" href="#">
                      Action
                    </NavLink>
                    <NavLink className="menu-item" href="#">
                      Another action
                    </NavLink>
                    <hr className="menu-divider" />
                    <NavLink className="menu-item" href="#">
                      Something else here
                    </NavLink>
                  </div>
                </li>
                <li className="nav-item">
                  <a className="nav-link disabled" aria-disabled="true">
                    Disabled
                  </a>
                </li>
              </ul>
              <form className="hstack gap-2" role="search">
                <input
                  className="form-control"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                />
                <button
                  className="btn-solid btn-icon theme-secondary"
                  type="submit"
                >
                  <svg className="bi" width="16" height="16">
                    <use href="#search" />
                  </svg>
                </button>
              </form>
            </div>
          </dialog> */}
        </div>
      </nav>
    </>
  );
};
