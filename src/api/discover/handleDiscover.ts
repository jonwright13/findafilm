import { Pref, Preferences } from "../../interface/general.types";
import { Title, TitleList } from "../../interface/api.types";
import { SelectionProps } from "../../interface/context.types";
import { fetchApi } from "../fetchApi";
import {
  getDiscoverEndpoint,
  getRecommendationEndpoint,
  parseDiscoverParams,
  getExistingIds,
  parseRecommendationParams,
} from "./_utils";

import { findTitle } from "./_utils";

let fetchCounter = 0;
let pageMax = 500;
let resultsMax = 25;
let attempt = 1;
const delay = 500;

// Function takes a response's data and tries to find a random title within the results. This is
// compared against the user's preferences to ensure it is not already present in their lists.
const getTitle = (res: TitleList, allIds: number[]): Title | undefined => {
  const title = findTitle(res, resultsMax);
  console.log("getTitle", title);

  if (attempt <= 50) {
    if (title === null || title === undefined) {
      attempt += 1;
      resultsMax = res ? res.results.length : 0;
      console.log("Null or undefined", res);
      return getTitle(res, allIds);
    }

    if (title.id === undefined) {
      attempt += 1;
      resultsMax = res ? res.results.length : 0;
      console.log("id undefined", res);
      return getTitle(res, allIds);
    }

    if (allIds.includes(title.id)) {
      attempt += 1;
      resultsMax = res ? res.results.length : 0;
      console.log("Existing match", res);
      return getTitle(res, allIds);
    }
    console.log("success", attempt);
    return title;
  } else {
    console.log("fail", attempt);
    return undefined;
  }
};

// Uses the discover endpoint to fetch a random page. If errors are detected (E.g. total_pages
// is less than the pageMax), then adjust the pageMax variable and try again. If a suitable page
// is found, pass the response data to the getTitle function to retrieve a title. If too many retries
// returns an error.
export const handleDiscover = async (
  selection: SelectionProps,
  prefs: Preferences
): Promise<Title | undefined> => {
  const allIds = getExistingIds(prefs, selection.type);
  const params = parseDiscoverParams(pageMax, selection);
  const option = getDiscoverEndpoint(selection.type);

  const res = await fetchApi<TitleList>(option, params);
  console.log("handleDiscover", { res });

  if (fetchCounter <= 30) {
    if (
      typeof res.data === "object" &&
      (res.data as TitleList)?.results.length > 0
    ) {
      console.log("Success", res.data);
      const title = getTitle(res.data as TitleList, allIds);
      return title;
    }
    console.log("handleDiscover no match", res);

    fetchCounter += 1;

    if (!res.data || (res.data as TitleList)?.results.length === 0) {
      const totalPages = res.data?.total_pages || 0;

      if (!res.data) {
        pageMax = totalPages;
      }

      setTimeout(() => {
        handleDiscover(selection, prefs);
      }, delay);
    } else {
      return undefined;
    }
  }
};

// Uses the recommendation endpoint to fetch a random page. Retries if errors are detected, and
// adjusts the pageMax variable to handl a lower number of total_pages than is found in the response.
// Suitable responses are passed to the getTitle function to retrieve a title. If too many retries,
// returns an error
export const handleRecommendations = async (
  selection: SelectionProps,
  prefs: Preferences,
  item: Pref
): Promise<Title | undefined> => {
  const id = item.id.toString();
  const existingIds = getExistingIds(prefs, item.type);
  const params = parseRecommendationParams(pageMax);
  const option = getRecommendationEndpoint(item.type);

  const res = await fetchApi<TitleList>(option, params, id, true);

  if (fetchCounter <= 30) {
    if (
      typeof res.data !== "object" &&
      (res.data as TitleList)?.results.length > 0
    ) {
      const title = getTitle(res.data as TitleList, existingIds);
      return title;
    }

    fetchCounter += 1;

    if (!res.data || (res.data as TitleList)?.results.length === 0) {
      const totalPages = res.data?.total_pages || 0;

      if (!res.data) {
        pageMax = totalPages;
      }
    }
    setTimeout(() => {
      handleRecommendations(selection, prefs, item);
    }, delay);
  } else {
    return undefined;
  }
};
