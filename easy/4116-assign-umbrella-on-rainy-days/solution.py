from typing import List


class Solution:
    def assignUmbrella(self, rain: List[int]) -> List[str]:
        n = len(rain)
        alice = bob = 0
        res = []
        for i in range(n):
            need_bob = rain[i] == 1
            need_alice = need_bob and i + 1 < n and rain[i + 1] == 1
            if need_alice and alice <= bob:
                res.append("Alice")
                alice += 1
            elif need_bob:
                res.append("Bob")
                bob += 1
            else:
                res.append("None")
        return res
