class Robot {
  /**
   * @param {number} width
   * @param {number} height
   */
  constructor(width, height) {
    this.w = width;
    this.h = height;
    this.perimeter = 2 * (width - 1) + 2 * (height - 1);
    this.idx = 0; // distance travelled along the border from (0, 0), counter-clockwise
    this.moved = false;
  }

  /** @param {number} num */
  step(num) {
    if (num > 0) {
      this.moved = true;
      this.idx = (this.idx + num) % this.perimeter;
    }
  }

  /** @return {number[]} */
  getPos() {
    const w = this.w;
    const h = this.h;
    let i = this.idx;
    if (i < w) return [i, 0]; // bottom edge
    i -= w - 1;
    if (i < h) return [w - 1, i]; // right edge
    i -= h - 1;
    if (i < w) return [w - 1 - i, h - 1]; // top edge, going west
    i -= w - 1;
    return [0, h - 1 - i]; // left edge, going south
  }

  /** @return {string} */
  getDir() {
    const w = this.w;
    const h = this.h;
    const i = this.idx;
    if (i === 0) return this.moved ? "South" : "East"; // a full lap arrives moving south
    if (i <= w - 1) return "East";
    if (i <= w - 1 + (h - 1)) return "North";
    if (i <= 2 * (w - 1) + (h - 1)) return "West";
    return "South";
  }
}

module.exports = { Robot };
