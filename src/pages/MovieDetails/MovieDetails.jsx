import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails, getMovieTrailer } from "../../api/tmdb";
import { Spinner, Container, Button } from "react-bootstrap";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [trailerKey, setTrailerKey] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);

      const result = await getMovieDetails(id);
      const trailer = await getMovieTrailer(id);

      if (result.error) {
        setError(result.error);
      } else {
        setMovie(result);
        saveToRecentlyWatched(result);
      }

      if (trailer && trailer.results && trailer.results.length > 0) {
        const officialTrailer = trailer.results.find(
          (vid) => vid.site === "YouTube" && vid.type === "Trailer"
        );
        setTrailerKey(officialTrailer ? officialTrailer.key : trailer.results[0].key);
      }

      setLoading(false);
    };

    fetchMovie();
  }, [id]);

  const saveToRecentlyWatched = (movie) => {
    let watchedMovies = JSON.parse(localStorage.getItem("recentlyWatched")) || [];
    const exists = watchedMovies.find((m) => m.id === movie.id);

    if (!exists) {
      watchedMovies.unshift({
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
      });

      if (watchedMovies.length > 12) watchedMovies.pop();
      localStorage.setItem("recentlyWatched", JSON.stringify(watchedMovies));
    }
  };

  if (loading)
    return (
      <div className="text-center my-5">
        <Spinner animation="border" variant="light" />
      </div>
    );

  if (error) return <h2 className="text-danger text-center">⚠️ {error}</h2>;

  return (
    <Container className="mt-5 ">
      <h1 className="text-danger fw-bold text-center mb-4">{movie.title}</h1>

      {trailerKey ? (
        <div className="ratio ratio-16x9 mb-4">
          <iframe
            src={`https://www.youtube.com/embed/${trailerKey}`}
            title="YouTube video player"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      ) : (
        <p className="text-muted text-center">No trailer available</p>
      )}

      <h4 className="fw-bold text-dark">Movie Summary</h4>
      <p className="text-dark">{movie.overview}</p>

      <h6>
        <strong>Release Date:</strong> {movie.release_date}
      </h6>
      <h6>
        <strong>Rating:</strong> {movie.vote_average} / 10
      </h6>

      {/* <div className="text-center mt-4">
        <Button variant="danger" size="lg">
          Watch Now
        </Button>
      </div> */}
    </Container>
  );
};

export default MovieDetails;



// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { getMovieDetails } from "../../api/tmdb";
// import { Spinner, Container, Button } from "react-bootstrap";

// const MovieDetails = () => {
//   const { id } = useParams();
//   const [movie, setMovie] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchMovie = async () => {
//       setLoading(true);
//       const result = await getMovieDetails(id);

//       if (result.error) {
//         setError(result.error);
//       } else {
//         setMovie(result);
//         saveToRecentlyWatched(result);
//       }

//       setLoading(false);
//     };

//     fetchMovie();
//   }, [id]);

//   const saveToRecentlyWatched = (movie) => {
//     let watchedMovies = JSON.parse(localStorage.getItem("recentlyWatched")) || [];
//     const exists = watchedMovies.find((m) => m.id === movie.id);

//     if (!exists) {
//       watchedMovies.unshift({
//         id: movie.id,
//         title: movie.title,
//         poster_path: movie.poster_path,
//       });

//       if (watchedMovies.length > 12) watchedMovies.pop(); // Limit storage to 12 movies
//       localStorage.setItem("recentlyWatched", JSON.stringify(watchedMovies));
//     }
//   };

//   if (loading)
//     return (
//       <div className="text-center my-5">
//         <Spinner animation="border" variant="light" />
//       </div>
//     );

//   if (error) return <h2 className="text-danger text-center">⚠️ {error}</h2>;

//   return (
//     <Container className="text-center mt-5">
//       <h1 className="text-danger fw-bold">{movie.title}</h1>
//       <img
//         className="img-fluid rounded shadow-lg mt-3"
//         src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
//         alt={movie.title}
//         style={{ maxHeight: "500px", objectFit: "cover" }}
//       />
//       <p className="mt-4">{movie.overview}</p>
//       <Button variant="danger" size="lg">
//         Watch Now
//       </Button>
//     </Container>
//   );
// };

// export default MovieDetails;





// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { getMovieVideos } from "../../api/tmdb";

// const MovieDetails = () => {
//   const { id } = useParams();
//   const [videos, setVideos] = useState([]);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchVideos = async () => {
//       const result = await getMovieVideos(id);

//       if (result.error) {
//         setError(result.error);
//       } else {
//         setVideos(result.filter(video => video.site === "YouTube"));
//       }
//     };

//     fetchVideos();
//   }, [id]);

//   if (error) return <h2 style={{ color: "red" }}>⚠️ {error}</h2>;

//   return (
//     <div>
//       <h1>Watch Movie</h1>
//       {videos.length > 0 ? (
//         <iframe
//           width="100%"
//           height="500"
//         //   src={`https://www.youtube.com/embed/${videos[0].key}`}
//         src={`https://www.youtube-nocookie.com/embed/${videos[0].key}`} //this reduces youtube's tracking cookies but does not elimintate the erro completely
//           title="Movie Trailer"
//           frameBorder="0"
//           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//           allowFullScreen
//         ></iframe>
//       ) : (
//         <h2>No videos available</h2>
//       )}
//     </div>
//   );
// };

// export default MovieDetails;
