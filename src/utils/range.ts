const range = (minimumOrMaximum: number, maximum?: number, increment?: number) => {
  const min = maximum ? minimumOrMaximum : 0;
  const max = maximum ? maximum : minimumOrMaximum;
  const inc = increment ?? 1;

  const array = [];
  for (let index = min; index < max; index += inc) {
    array.push(index);
  };
  return array;
};

export default range;