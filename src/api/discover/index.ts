import { Preferences } from "../../interface/general.types";
import { SelectionProps } from "../../interface/context.types";
import { Title } from "../../interface/api.types";
import { handleDiscover, handleRecommendations } from "./handleDiscover";
import { getRandPref } from "./_utils";

let attempt = 1;

// Gets a random title from user's preferences (Watched and watchlist) or returns false if
// arrays are empty. If false, use the discover endpoint to return a random title. If a title
// is returned, then randomly choose to use the discover endpoint or get a recommendation using
// the title.
const fetchDiscover = async (
  selection: SelectionProps,
  prefs: Preferences
): Promise<Title | undefined> => {
  const randPref = getRandPref(prefs);

  let title;
  if (typeof randPref !== "object") {
    title = await handleDiscover(selection, prefs);
  } else {
    if (Math.random() >= 0.5) {
      title = await handleDiscover(selection, prefs);
    } else {
      title = await handleRecommendations(selection, prefs, randPref);
    }
  }

  if (title !== undefined) {
    console.log("fetchDiscover", { title });
    return title;
  } else {
    console.log("undefined", title);
    if (attempt <= 30) {
      attempt += 1;
      await fetchDiscover(selection, prefs);
    } else {
      throw new Error("Error finding title. Please try again");
    }
  }
};

export default fetchDiscover;
