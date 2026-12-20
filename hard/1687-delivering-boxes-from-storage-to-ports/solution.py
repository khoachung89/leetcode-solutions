from collections import deque
from typing import List


class Solution:
    def boxDelivering(self, boxes: List[List[int]], portsCount: int, maxBoxes: int, maxWeight: int) -> int:
        n = len(boxes)
        # Boxes are 1-indexed below. weight[i]: total weight of boxes 1..i.
        # change[i]: how many times the port changes between consecutive boxes in 1..i.
        weight = [0] * (n + 1)
        change = [0] * (n + 1)
        for i in range(1, n + 1):
            weight[i] = weight[i - 1] + boxes[i - 1][1]
            change[i] = change[i - 1] + (1 if i > 1 and boxes[i - 1][0] != boxes[i - 2][0] else 0)

        # One trip with boxes j+1..i costs 2 + change[i] - change[j+1], so
        # dp[i] = change[i] + 2 + min over allowed j of (dp[j] - change[j+1]).
        dp = [0] * (n + 1)
        g = lambda j: dp[j] - change[j + 1]
        window = deque()  # candidate j, with g increasing from front to back
        for i in range(1, n + 1):
            j = i - 1
            while window and g(window[-1]) >= g(j):
                window.pop()
            window.append(j)
            while i - window[0] > maxBoxes or weight[i] - weight[window[0]] > maxWeight:
                window.popleft()
            dp[i] = g(window[0]) + change[i] + 2
        return dp[n]
