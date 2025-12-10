import { Link } from "react-router-dom";

const Navbar =() => {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark bg-secondary shadow-lg p-3">
          <div className="container">
            <h1 className="navbar-brand text-danger fw-bold">Trailer Discovery App</h1>
            <div className="collapse navbar-collapse">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link to="/" className="nav-link text-light fw-bold">Home</Link>
                </li>
                <li className="nav-item">
                  <Link to="/search" className="nav-link text-light fw-bold">Search</Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
        </>
    )
}

export default Navbar;