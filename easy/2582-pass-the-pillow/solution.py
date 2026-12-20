class Solution:
    def passThePillow(self, n: int, time: int) -> int:
        # One sweep from one end to the other takes n - 1 seconds.
        sweeps, step = divmod(time, n - 1)
        # An even number of finished sweeps leaves the pillow at person 1 moving right.
        return 1 + step if sweeps % 2 == 0 else n - step
