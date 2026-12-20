class Solution:
    def nthPersonGetsNthSeat(self, n: int) -> float:
        # Alone on the plane, the only passenger always gets their own seat.
        # Otherwise the last free seat is the first or the last one with equal chance.
        return 1.0 if n == 1 else 0.5
