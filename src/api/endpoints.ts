import { Endpoints } from "../interface/api.types";

// Object containing all endpoints.
// Could turn this into a nested dict for better traversing
export const endpoints: Endpoints = {
  DISCOVER_MOVIE: "/discover/movie",
  DISCOVER_TV: "/discover/tv",
  MOVIE_GENRES: "/genre/movie/list",
  TV_GENRES: "/genre/tv/list",
  MOVIE_CERTIFICATIONS: "/certification/movie/list",
  TV_CERTIFICATIONS: "/certification/tv/list",
  LANGUAGES: "/configuration/languages",
  MOVIE: "/movie",
  TV: "/tv",
};
