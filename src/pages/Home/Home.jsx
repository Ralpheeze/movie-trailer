// import { useEffect, useState } from "react";
// import { getTrendingMovies, getMoviesByGenre  } from "../../api/tmdb";
// import { Link } from "react-router-dom";
// import { Carousel, Spinner, Container, Row, Col, Card } from "react-bootstrap";

// const genres = {
//     Action: 28,
//     Thriller: 53,
//     Romance: 10749,
//     SciFi: 878,
//     Superhero: 12,  // Adventure category
// };

// const Home = () => {
// //   const [movies, setMovies] = useState([]);
//   const [trendingMovies, setTrendingMovies] = useState([]);
//   const [genreMovies, setGenreMovies] = useState({});
// //   const [recentlyWatched, setRecentlyWatched] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchMovies = async () => {
//         setLoading(true);
//         try {
//             const trending = await getTrendingMovies();
//             const genreResults = await Promise.all(
//                 Object.entries(genres).map(async ([genreName, genreId]) => {
//                     const movies = await getMoviesByGenre(genreId);
//                     return { [genreName]: movies };
//                 })
//             );

//             // Merge all genres into an object
//             const genreData = genreResults.reduce((acc, curr) => ({ ...acc, ...curr }), {});

//             setTrendingMovies(trending);
//             setGenreMovies(genreData);
//         } catch (err) {
//             setError("Failed to fetch movies. Try again.");
//         }
//         setLoading(false);
//     };

//     fetchMovies();
// }, []);
//   return (
//     <Container className="mt-5 book">
//       {/* <h1 className="text-center fw-bold mb-4">Trending Movies</h1> */}

//       {/* Bootstrap Carousel */}
//       {/* <Carousel>
//         {movies.slice(0, 5).map((movie) => (
//           <Carousel.Item key={movie.id}>
//             <Link to={`/movie/${movie.id}`}>
//               <img
//                 className="d-block w-100 rounded"
//                 src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
//                 alt={movie.title}
//                 style={{ maxHeight: "500px", objectFit: "cover" }}
//               />
//               <Carousel.Caption className="bg-dark rounded p-2">
//                 <h3 className="fw-bold">{movie.title}</h3>
//               </Carousel.Caption>
//             </Link>
//           </Carousel.Item>
//         ))}
//       </Carousel> */}

//       {/* Recently Watched Carousel */}
//       {/* {recentlyWatched.length > 0 && (
//         <>
//           <h2 className="text-dark fw-bold mt-5">Recently Watched</h2>
//           <Carousel indicators={false}>
//             {Array.from({ length: Math.ceil(recentlyWatched.length / 4) }).map((_, index) => (
//               <Carousel.Item key={index}>
//                 <Row>
//                   {recentlyWatched.slice(index * 4, index * 4 + 4).map((movie) => (
//                     <Col key={movie.id} md={3} sm={6} xs={12} className="mb-4">
//                       <Link to={`/movie/${movie.id}`} className="text-decoration-none">
//                         <Card className="bg-secondary text-white shadow-lg">
//                           <Card.Img
//                             variant="top"
//                             src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
//                             alt={movie.title}
//                           />
//                           <Card.Body>
//                             <Card.Title className="text-center">{movie.title}</Card.Title>
//                           </Card.Body>
//                         </Card>
//                       </Link>
//                     </Col>
//                   ))}
//                 </Row>
//               </Carousel.Item>
//             ))}
//           </Carousel>
//         </>
//       )} */}

//         {/* Trending Movies */}
//         {loading && <p>Loading...</p>}
//             {error && <p className="error">{error}</p>}
//         <section>
//             <h2>🔥 Trending Now</h2>
//             <div className="movie-row">
//                 {trendingMovies.map(movie => (
//                     <img key={movie.id} className="movie-poster" src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} alt={movie.title} />
//                 ))}
//             </div>
//         </section>

//         {/* Genre-Based Movies */}
//         {Object.entries(genreMovies).map(([genre, movies]) => (
//             <section key={genre}>
//                 <h2>{genre} Movies</h2>
//                 <div className="movie-row">
//                     {movies.map(movie => (
//                         <img key={movie.id} className="movie-poster" src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`} alt={movie.title} />
//                     ))}
//                 </div>
//             </section>
//         ))}

//       {/* Movie Grid */}
//       {/* <h2 className=" fw-bold mt-5">More Movies</h2>
//       <Row className="mt-3">
//         {movies.slice(5).map((movie) => (
//           <Col key={movie.id} md={3} sm={6} xs={12} className="mb-4">
//             <Link to={`/movie/${movie.id}`} className="text-decoration-none">
//               <Card className="bg-secondary text-white shadow-lg">
//                 <Card.Img
//                   variant="top"
//                   src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
//                   alt={movie.title}
//                 />
//                 <Card.Body>
//                   <Card.Title className="text-center">{movie.title}</Card.Title>
//                 </Card.Body>
//               </Card>
//             </Link>
//           </Col>
//         ))}
//       </Row> */}
//     </Container>
//   );
// };

// export default Home;




//WORKING FINE WITH RANDOM MOVIES
import { useEffect, useState } from "react";
import { getTrendingMovies } from "../../api/tmdb";
import { Link } from "react-router-dom";
import { Carousel, Spinner, Container, Row, Col, Card } from "react-bootstrap";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [recentlyWatched, setRecentlyWatched] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      const result = await getTrendingMovies();

      if (result.error) {
        setError(result.error);
      } else {
        setMovies(result);
      }

      setLoading(false);
    };

    fetchMovies();
    loadRecentlyWatched();
  }, []);

  const loadRecentlyWatched = () => {
    const watchedMovies = JSON.parse(localStorage.getItem("recentlyWatched")) || [];
    setRecentlyWatched(watchedMovies);
  };

  if (loading)
    return (
      <div className="text-center my-5">
        <Spinner animation="border" variant="light" />
      </div>
    );
  if (error) return <h2 className="text-danger text-center">⚠️ {error}</h2>;

  return (
    <Container className="mt-5 book">
      <h1 className="text-center fw-bold mb-4">Trending Movies</h1>

      {/* Bootstrap Carousel */}
      <Carousel>
        {movies.slice(0, 5).map((movie) => (
          <Carousel.Item key={movie.id}>
            <Link to={`/movie/${movie.id}`}>
              <img
                className="d-block w-100 rounded"
                src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                alt={movie.title}
                style={{ maxHeight: "500px", objectFit: "cover" }}
              />
              <Carousel.Caption className="bg-dark rounded p-2">
                <h3 className="fw-bold">{movie.title}</h3>
              </Carousel.Caption>
            </Link>
          </Carousel.Item>
        ))}
      </Carousel>

      {/* Recently Watched Carousel */}
      {recentlyWatched.length > 0 && (
        <>
          <h2 className="text-dark fw-bold mt-5">Recently Watched</h2>
          <Carousel indicators={false}>
            {Array.from({ length: Math.ceil(recentlyWatched.length / 4) }).map((_, index) => (
              <Carousel.Item key={index}>
                <Row>
                  {recentlyWatched.slice(index * 4, index * 4 + 4).map((movie) => (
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
              </Carousel.Item>
            ))}
          </Carousel>
        </>
      )}

      {/* Movie Grid */}
      <h2 className=" fw-bold mt-5">More Movies</h2>
      <Row className="mt-3">
        {movies.slice(5).map((movie) => (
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

export default Home;





// import { useEffect, useState } from "react";
// import { getTrendingMovies } from "../../api/tmdb";
// import { Link } from "react-router-dom";
// import { Carousel, Spinner, Container, Row, Col, Card } from "react-bootstrap";

// const Home = () => {
//   const [movies, setMovies] = useState([]);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchMovies = async () => {
//       setLoading(true);
//       const result = await getTrendingMovies();

//       if (result.error) {
//         setError(result.error);
//       } else {
//         setMovies(result);
//       }

//       setLoading(false);
//     };

//     fetchMovies();
//   }, []);

//   if (loading)
//     return (
//       <div className="text-center my-5">
//         <Spinner animation="border" variant="light" />
//       </div>
//     );
//   if (error) return <h2 className="text-danger text-center">⚠️ {error}</h2>;

//   return (
//     <Container className="mt-5">
//       <h1 className="text-center text-danger fw-bold mb-4">Trending Movies</h1>

//       {/* Bootstrap Carousel */}
//       <Carousel>
//         {movies.slice(0, 5).map((movie) => (
//           <Carousel.Item key={movie.id}>
//             <Link to={`/movie/${movie.id}`}>
//               <img
//                 className="d-block w-100 rounded"
//                 src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
//                 alt={movie.title}
//                 style={{ maxHeight: "500px", objectFit: "cover" }}
//               />
//               <Carousel.Caption className="bg-dark rounded p-2">
//                 <h3 className="fw-bold">{movie.title}</h3>
//               </Carousel.Caption>
//             </Link>
//           </Carousel.Item>
//         ))}
//       </Carousel>

//       {/* Movie Grid */}
//       <h2 className="text-light fw-bold mt-5">More Movies</h2>
//       <Row className="mt-3">
//         {movies.slice(5).map((movie) => (
//           <Col key={movie.id} md={3} sm={6} xs={12} className="mb-4">
//             <Link to={`/movie/${movie.id}`} className="text-decoration-none">
//               <Card className="bg-secondary text-white shadow-lg">
//                 <Card.Img
//                   variant="top"
//                   src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
//                   alt={movie.title}
//                 />
//                 <Card.Body>
//                   <Card.Title className="text-center">{movie.title}</Card.Title>
//                 </Card.Body>
//               </Card>
//             </Link>
//           </Col>
//         ))}
//       </Row>
//     </Container>
//   );
// };

// export default Home;
