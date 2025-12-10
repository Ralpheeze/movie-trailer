import { useState } from "react";
import { searchMovies } from "../../api/tmdb";
import { Spinner, Container, Row, Col, Card, Form, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const Search = () => {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = await searchMovies(query);

    if (result.error) {
      setError(result.error);
      setMovies([]);
    } else {
      setMovies(result);
    }

    setLoading(false);
  };

  return (
    <Container className="mt-5">
      <h1 className="text-center  fw-bold mb-4">Search Movies</h1>

      {/* Search Bar */}
      <Form onSubmit={handleSearch} className="d-flex mb-4">
        <Form.Control
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter movie name..."
          className="me-2 shadow-lg"
        />
        <Button type="submit" variant="danger" className="shadow-lg">
          Search
        </Button>
      </Form>

      {/* Loading Indicator */}
      {loading && (
        <div className="text-center my-5">
          <Spinner animation="border" variant="light" />
        </div>
      )}

      {/* Error Message */}
      {error && <h2 className="text-danger text-center">⚠️ {error}</h2>}

      {/* Movie Results */}
      <Row className="mt-3">
        {movies.map((movie) => (
          <Col key={movie.id} md={3} sm={6} xs={12} className="mb-4">
            <Link to={`/movie/${movie.id}`} className="text-decoration-none">
              <Card className="bg-secondary text-white shadow-lg">
                <Card.Img
                  variant="top"
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                />
                <Card.Body>
                  <Card.Title className="text-center">{movie.title}</Card.Title>
                </Card.Body>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Search;
