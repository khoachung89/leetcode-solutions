from typing import List


class Solution:
    def shortestToChar(self, s: str, c: str) -> List[int]:
        n = len(s)
        answer = [n] * n
        # Left to right: distance to the nearest c on the left.
        last = -n
        for i in range(n):
            if s[i] == c:
                last = i
            answer[i] = i - last
        # Right to left: keep the smaller of that and the nearest c on the right.
        last = 2 * n
        for i in range(n - 1, -1, -1):
            if s[i] == c:
                last = i
            answer[i] = min(answer[i], last - i)
        return answer
