from typing import List


class Solution:
    def eliminateMaximum(self, dist: List[int], speed: List[int]) -> int:
        n = len(dist)
        # arrive[t] = how many monsters reach the city at the start of minute t (ceil(dist / speed)).
        arrive = [0] * (n + 1)
        for d, s in zip(dist, speed):
            t = (d + s - 1) // s
            if t < n:
                arrive[t] += 1
        # One shot per minute, at minutes 0, 1, ...; by minute t we have fired t shots.
        arrived = 0
        for t in range(n):
            arrived += arrive[t]
            if arrived > t:
                return t
        return n
