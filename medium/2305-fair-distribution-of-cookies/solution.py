from typing import List


class Solution:
    def distributeCookies(self, cookies: List[int], k: int) -> int:
        bags = sorted(cookies, reverse=True)  # big bags first: bad branches die sooner
        load = [0] * k
        best = sum(bags)

        def place(i: int) -> None:
            nonlocal best
            if i == len(bags):
                best = min(best, max(load))
                return
            for j in range(k):
                if load[j] + bags[i] < best:  # otherwise this branch cannot improve
                    load[j] += bags[i]
                    place(i + 1)
                    load[j] -= bags[i]
                if load[j] == 0:  # all empty children are alike: try only one
                    break

        place(0)
        return best
