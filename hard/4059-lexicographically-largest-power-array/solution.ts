export function largestPower(nums: number[]): number[] {
  // The permutation is kept as an ordered list of blocks; inside a block the order is
  // still free. Each bit, from high to low, refines the blocks as little as needed to
  // make its prefix as long as possible.
  const blocks: number[][] = [nums.slice()];
  const power: number[] = [];
  for (let b = 14; b >= 0; b--) {
    let length = 0;
    for (let i = 0; i < blocks.length; i++) {
      const block = blocks[i];
      const withBit = block.filter((x) => (x >> b) & 1);
      if (withBit.length === block.length) {
        length += block.length; // the whole block keeps the prefix going
        continue;
      }
      length += withBit.length; // the prefix stops inside this block
      if (withBit.length > 0) {
        // forced: elements with the bit go first
        blocks.splice(i, 1, withBit, block.filter((x) => !((x >> b) & 1)));
      }
      break;
    }
    power.push(length);
  }
  return power;
}
