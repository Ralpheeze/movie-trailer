import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Search from "./component/Search/Search";
import Home from "./pages/Home/Home";
import MovieDetails from "./pages/MovieDetails/MovieDetails";
// import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from "./component/Navbar/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Form } from "react-bootstrap";



const App = () => {
  return (
    <Router>
      <Navbar/>

      {/* <Form onSubmit={handleSearch} action="">
        <div className="position-fixed top-0 start-50 translate-middle-x mt-5 w-50">
            <input
              type="text"
              className="form-control shadow-lg"
              placeholder="Search for a movie..."
            />
            <Button type="submit" variant="danger" className="shadow-lg">
              Search
            </Button>
          </div>
      </Form> */}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </Router>
  );
};

export default App;
