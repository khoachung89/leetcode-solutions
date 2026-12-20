class Solution:
    def magicalString(self, n: int) -> int:
        s = [1, 2, 2]
        read = 2  # s[read] says how long the next group is
        while len(s) < n:
            nxt = 3 - s[-1]  # groups alternate between 1s and 2s
            s.extend([nxt] * s[read])
            read += 1
        return s[:n].count(1)
