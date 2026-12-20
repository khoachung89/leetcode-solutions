export function distanceTraveled(mainTank: number, additionalTank: number): number {
  let distance = 0;
  while (mainTank >= 5) {
    mainTank -= 5;
    distance += 50;
    if (additionalTank > 0) {
      additionalTank--;
      mainTank++;
    }
  }
  return distance + mainTank * 10;
}
