export class ParkingSystem {
  // free[t] = free slots for car type t (1 = big, 2 = medium, 3 = small); index 0 unused
  private free: number[];

  constructor(big: number, medium: number, small: number) {
    this.free = [0, big, medium, small];
  }

  addCar(carType: number): boolean {
    if (this.free[carType] === 0) return false;
    this.free[carType]--;
    return true;
  }
}
