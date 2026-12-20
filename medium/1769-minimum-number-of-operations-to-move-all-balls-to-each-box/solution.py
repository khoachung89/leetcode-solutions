from typing import List


class Solution:
    def minOperations(self, boxes: str) -> List[int]:
        n = len(boxes)
        ans = [0] * n
        # left to right: cost of moving every ball on the left to box i
        balls = cost = 0
        for i in range(n):
            ans[i] = cost
            balls += boxes[i] == "1"
            cost += balls
        # right to left: same for the balls on the right
        balls = cost = 0
        for i in range(n - 1, -1, -1):
            ans[i] += cost
            balls += boxes[i] == "1"
            cost += balls
        return ans
