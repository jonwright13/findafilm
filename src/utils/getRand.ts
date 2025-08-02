// Random number generator. Takes a low and high and returns an integer within those bounds
export const getRandNum = (low: number, high: number): number => {
  return Math.max(low, Math.round(Math.random() * high));
};
