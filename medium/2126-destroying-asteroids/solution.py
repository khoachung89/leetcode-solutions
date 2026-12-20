from typing import List


class Solution:
    def asteroidsDestroyed(self, mass: int, asteroids: List[int]) -> bool:
        # Always take the smallest remaining asteroid: it is the easiest to beat,
        # and beating it only makes the planet heavier.
        for a in sorted(asteroids):
            if mass < a:
                return False
            mass += a
        return True
