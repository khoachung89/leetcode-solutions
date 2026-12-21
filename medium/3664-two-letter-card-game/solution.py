from typing import List


class Solution:
    def score(self, cards: List[str], x: str) -> int:
        both = 0  # cards "xx"
        first = [0] * 26  # cards "x?" counted by the other letter
        second = [0] * 26  # cards "?x" counted by the other letter
        for c in cards:
            a, b = c[0], c[1]
            if a == x and b == x:
                both += 1
            elif a == x:
                first[ord(b) - 97] += 1
            elif b == x:
                second[ord(a) - 97] += 1
        s1, m1 = sum(first), max(first)
        s2, m2 = sum(second), max(second)

        def pairs(total: int, biggest: int, wild: int) -> int:
            # max matching where only cards of different classes pair up
            t = total + wild
            return min(t // 2, t - max(biggest, wild))

        best = 0
        for w in range(both + 1):  # w of the "xx" cards join the first group
            best = max(best, pairs(s1, m1, w) + pairs(s2, m2, both - w))
        return best
