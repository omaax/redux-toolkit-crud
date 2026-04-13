import react from "react";
import { useDispatch, useSelector } from "react-redux";
import { MovieInput } from "./MovieInput";
import { removeMovie } from "../movieSlice";

export const MovieList = () => {
  const movies = useSelector((state) => state.movie.movies);
  const dispatch = useDispatch();

  const handleRemoveMovie = (id) => {
    dispatch(removeMovie(id));
  };
  return (
    <div className="">
      <MovieInput />
      <h1>Movie List</h1>
      {movies.map((movie) => (
        <div key={movie.id}>
          <h2>{movie.name}</h2>
          <button onClick={() => handleRemoveMovie(movie.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};
