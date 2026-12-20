class Solution {
  /**
   * @param {number} radius
   * @param {number} x_center
   * @param {number} y_center
   */
  constructor(radius, x_center, y_center) {
    this.radius = radius;
    this.x = x_center;
    this.y = y_center;
  }

  /** @return {number[]} */
  randPoint() {
    // Area inside distance d grows like d^2, so the distance must be r * sqrt(u), not r * u:
    // then P(distance <= d) = (d / r)^2, exactly the share of the disc's area.
    const d = this.radius * Math.sqrt(Math.random());
    const angle = Math.random() * 2 * Math.PI;
    return [this.x + d * Math.cos(angle), this.y + d * Math.sin(angle)];
  }
}

module.exports = { Solution };
