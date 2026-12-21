class Solution:
    def maximumGap(self, skill: str, station: str) -> int:
        n, m = len(skill), len(station)
        # earliest[i]: leftmost station worker i can get when workers 0..i match greedily from the left.
        earliest = [0] * n
        j = 0
        for i in range(n):
            while station[j] != skill[i]:
                j += 1
            earliest[i] = j
            j += 1
        # latest[i]: rightmost station worker i can get when workers i..n-1 match greedily from the right.
        latest = [0] * n
        j = m - 1
        for i in range(n - 1, -1, -1):
            while station[j] != skill[i]:
                j -= 1
            latest[i] = j
            j -= 1
        best = 0
        for i in range(1, n):
            best = max(best, latest[i] - earliest[i - 1])
        return best
