class ParkingSystem {
  /**
   * @param {number} big
   * @param {number} medium
   * @param {number} small
   */
  constructor(big, medium, small) {
    // free[t] = free slots for car type t (1 = big, 2 = medium, 3 = small); index 0 unused
    this.free = [0, big, medium, small];
  }

  /**
   * @param {number} carType
   * @return {boolean}
   */
  addCar(carType) {
    if (this.free[carType] === 0) return false;
    this.free[carType]--;
    return true;
  }
}

module.exports = { ParkingSystem };
