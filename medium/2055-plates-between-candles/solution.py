from typing import List


class Solution:
    def platesBetweenCandles(self, s: str, queries: List[List[int]]) -> List[int]:
        n = len(s)
        plates = [0] * (n + 1)  # plates[i] = number of '*' in s[:i]
        left = [-1] * n  # nearest candle at or before i
        right = [n] * n  # nearest candle at or after i
        last = -1
        for i, ch in enumerate(s):
            plates[i + 1] = plates[i] + (ch == "*")
            if ch == "|":
                last = i
            left[i] = last
        last = n
        for i in range(n - 1, -1, -1):
            if s[i] == "|":
                last = i
            right[i] = last
        answer = []
        for lo, hi in queries:
            a, b = right[lo], left[hi]
            answer.append(plates[b] - plates[a] if a < b else 0)
        return answer
