from typing import List


class Solution:
    def minMaxWaitingTime(self, demand: List[int], fuel: List[int]) -> int:
        # State when car i becomes allowed: (fuel left in 0, fuel left in 1,
        # time until dispenser 0 is free, time until dispenser 1 is free), all relative
        # to the moment car i is allowed. Value: smallest max wait so far.
        # Waiting offsets never exceed max(demand) <= 20, so the state space is small.
        states = {(fuel[0], fuel[1], 0, 0): 0}
        served = 0
        for d in demand:
            nxt = {}
            for (f0, f1, a0, a1), w in states.items():
                if f0 >= d:  # use dispenser 0: wait a0, then the clock moves to that start
                    key = (f0 - d, f1, d, max(0, a1 - a0))
                    val = max(w, a0)
                    if val < nxt.get(key, 1 << 30):
                        nxt[key] = val
                if f1 >= d:  # use dispenser 1
                    key = (f0, f1 - d, max(0, a0 - a1), d)
                    val = max(w, a1)
                    if val < nxt.get(key, 1 << 30):
                        nxt[key] = val
            if not nxt:  # no choice can serve this car: every path stops here
                break
            states = nxt
            served += 1
        if served == 0:
            return -1
        return min(states.values())
