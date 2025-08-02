// Sorts an array of objects based on a passed key
export const sortArray = (array: any[], key: string): any[] => {
  return array.sort((a, b) => {
    if (a[key] < b[key]) {
      return -1;
    }
    if (a[key] > b[key]) {
      return 1;
    }
    return 0;
  });
};
