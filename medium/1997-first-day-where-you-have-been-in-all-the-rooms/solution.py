from typing import List


class Solution:
    def firstDayBeenInAllRooms(self, nextVisit: List[int]) -> int:
        MOD = 10**9 + 7
        n = len(nextVisit)
        # first[i] = day of the first arrival in room i. Arriving there makes the
        # visit count odd, so we jump back to nextVisit[i]; every room before i has
        # an even count again, and reaching i a second time takes first[i] - first[nextVisit[i]] + 1
        # more days, after which one more day moves us to i + 1.
        first = [0] * n
        for i in range(n - 1):
            first[i + 1] = (2 * first[i] - first[nextVisit[i]] + 2) % MOD
        return first[n - 1]
