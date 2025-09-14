import { useState } from "react";
import { useQuery, useLazyQuery, gql } from "@apollo/client";

const QUERY_ALL_USERS = gql`
  query GetUsers {
    users {
      id
      name
      age
      gender
      nationality
    }
  }
`;

const QUERY_ALL_MOVIES = gql`
  query GetMovies {
    movies {
      id
      name
      year
      genre
    }
  }
`;

const GET_MOVIE = gql`
  query Movie($name: String!) {
    movie(name: $name) {
      id
      name
      year
      genre
    }
  }
`;

const DisplayData = () => {
  const [search, setSearch] = useState("");

  const { data: usersData } = useQuery(QUERY_ALL_USERS);
  const { data: moviesData } = useQuery(QUERY_ALL_MOVIES);
  const [getMovie, { data: searchData }] = useLazyQuery(GET_MOVIE);

  return (
    <div className="container">
      <div className="search-container">
        <div className="search-form">
          <input
            type="text"
            placeholder="Enter Movie"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            onClick={() => {
              getMovie({ variables: { name: search } });
            }}
          >
            Search
          </button>
        </div>
        <div className="search-output">
          {searchData && (
            <div>
              <div>Name: {searchData.movie.name}</div>
              <div>Year: {searchData.movie.year}</div>
              <div>Genre: {searchData.movie.genre}</div>
            </div>
          )}
        </div>
      </div>

      <div className="users-container">
        {usersData &&
          usersData.users.map((user) => {
            return (
              <div className="user-content" key={user.id}>
                <div>Name: {user.name}</div>
                <div>Age: {user.age}</div>
                <div>Gender: {user.gender}</div>
                <div>Nationality: {user.nationality}</div>
              </div>
            );
          })}
      </div>

      <div className="movies-container">
        {moviesData &&
          moviesData.movies.map((movie) => {
            return (
              <div className="movie-content" key={movie.id}>
                <div>Name: {movie.name}</div>
                <div>Year: {movie.year}</div>
                <div>Genre: {movie.genre}</div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default DisplayData;
