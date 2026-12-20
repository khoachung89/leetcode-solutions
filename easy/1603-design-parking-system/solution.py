class ParkingSystem:
    def __init__(self, big: int, medium: int, small: int):
        # free[t] = free slots for car type t (1 = big, 2 = medium, 3 = small); index 0 unused
        self.free = [0, big, medium, small]

    def addCar(self, carType: int) -> bool:
        if self.free[carType] == 0:
            return False
        self.free[carType] -= 1
        return True
