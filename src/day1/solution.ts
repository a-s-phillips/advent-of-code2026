export const groupByNumber = (numbers: string[]): number[][] => {
  let a: number;
  let j = -1;
  return numbers
    .map((x) => parseInt(x))
    .toSorted()
    .reduce((cur, prev): number[][] => {
      if (prev !== a) {
        a = prev;
        j++;
      }
      const existing = cur[j];
      cur[j] = existing ? existing?.concat(prev) : [prev];
      return cur;
    }, []);
};

export const sortByLength = (groupedNumbers: number[][]): number[][] =>
  groupedNumbers.toSorted((a: number[], b: number[]) => {
    if (a.length < b.length) {
      return -1;
    }
    if (a.length > b.length) {
      return 1;
    }

    return 0;
  });
