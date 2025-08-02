import { Pref, Preferences, Type } from "../../interface/general.types";
import {
  Endpoints,
  DiscoverParams,
  RecommendationParams,
  DiscoverSortBy,
  TitleList,
  Title,
} from "../../interface/api.types";
import { getRandNum } from "../../utils/getRand";
import { SelectionProps } from "../../interface/context.types";

// Array of sorting options for the discover endpoint
const sortByOptions: DiscoverSortBy[] = [
  "popularity.desc",
  "revenue.desc",
  "title.desc",
  "vote_average.desc",
  "vote_count.desc",
];

// Returns a random index within the response results.
const getRandIndex = (
  res: TitleList,
  minIndex: number = 1,
  maxIndex: number = 25
): number => {
  const rand: number = getRandNum(minIndex, maxIndex);
  const fixer: number = Math.min(rand, res.results.length - 1);
  return fixer;
};

// Within the response data results, gets a random index to return a title
export const findTitle = (res: TitleList, resultsMax: number): Title | null => {
  const randIndex = getRandIndex(res, 1, resultsMax);

  return res ? res.results[randIndex] : null;
};

// Switch to choose which discover endpoint to use depending on user filter.
// If all is selected, then randomly select one of the 2 options
export const getDiscoverEndpoint = (type: Type): keyof Endpoints => {
  switch (type) {
    case "movie":
      return "DISCOVER_MOVIE";
    case "tv":
      return "DISCOVER_TV";
    default:
      const rand = Math.random() >= 0.5;
      if (rand) {
        return "DISCOVER_MOVIE";
      } else {
        return "DISCOVER_TV";
      }
  }
};

// Switch to choose which recommendation endpoint to use depending on the title type
export const getRecommendationEndpoint = (type: Type): keyof Endpoints => {
  switch (type) {
    case "movie":
      return "MOVIE";
    case "tv":
      return "TV";
    default:
      return "MOVIE";
  }
};

// Selects a random sorting option for the discover params
const selectSorting = (): DiscoverSortBy => {
  const index = Math.floor(Math.random() * sortByOptions.length);
  return sortByOptions[index];
};

// Gets a random page number as a string to pass to the endpoint params
const getRandPageNum = (pageMax: number): string => {
  return getRandNum(1, pageMax).toString();
};

// parses the genre option for the discover param
const getGenre = (genre: string): string | string[] => {
  return genre === "all" ? "" : [genre];
};

// Parses the language option for the discover params
const getLanguage = (language: string): string => {
  return language === "all" ? "" : language;
};

// Parses the params to pass to the discover endpoint
export const parseDiscoverParams = (
  pageMax: number,
  selection: SelectionProps
): DiscoverParams => {
  const pageNum = getRandPageNum(pageMax);
  const genres = getGenre(selection.genre);
  const languages = getLanguage(selection.language);

  return {
    page: pageNum,
    with_genres: genres,
    with_original_language: languages,
    sort_by: selectSorting(),
  };
};

// Parses the params to pass to the recommendations endpoint
export const parseRecommendationParams = (
  pageMax: number
): RecommendationParams => {
  const pageNum = getRandPageNum(pageMax);
  return {
    page: pageNum,
  };
};

// Gets all existing titles as a flat array of ids (numbers) from a user's preferences
export const getExistingIds = (prefs: Preferences, type: Type): number[] => {
  return Object.values(prefs)
    .flat()
    .filter((p) => p.type === type)
    .map((p) => p.id);
};

// Checks a user's watched and watchlist arrays and returns a random title. Returns false if
// the user has no saved preferences
export const getRandPref = (prefs: Preferences): Pref | boolean => {
  if (prefs.watched.length === 0 && prefs.watchlist.length === 0) return false;

  const targetArr = [...prefs.watched, ...prefs.watchlist];
  const randIndex = getRandNum(0, targetArr.length - 1);
  return targetArr[randIndex];
};
