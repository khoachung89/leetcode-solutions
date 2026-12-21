from typing import List


class Solution:
    def shiftDistance(self, s: str, t: str, nextCost: List[int], previousCost: List[int]) -> int:
        # prefix sums over the alphabet written twice, so a wrap-around is a plain range
        nxt = [0] * 53
        prv = [0] * 53
        for i in range(52):
            nxt[i + 1] = nxt[i] + nextCost[i % 26]
            prv[i + 1] = prv[i] + previousCost[i % 26]
        total = 0
        for a, b in zip(s, t):
            x, y = ord(a) - 97, ord(b) - 97
            # forward x -> y pays nextCost[x .. y-1]
            fwd = nxt[y + (26 if y < x else 0)] - nxt[x]
            # backward x -> y pays previousCost[x], previousCost[x-1], ..., previousCost[y+1]
            back = prv[x + (26 if x < y else 0) + 1] - prv[y + 1]
            total += min(fwd, back)
        return total
