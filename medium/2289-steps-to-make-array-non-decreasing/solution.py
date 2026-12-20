from typing import List


class Solution:
    def totalSteps(self, nums: List[int]) -> int:
        # stack of (value, step at which this value is removed; 0 = never removed)
        stack = []
        answer = 0
        for x in nums:
            steps = 0
            # smaller-or-equal values on the left are gone before x is, and x can only
            # be eaten after the last of them has been eaten
            while stack and stack[-1][0] <= x:
                steps = max(steps, stack.pop()[1])
            steps = steps + 1 if stack else 0
            answer = max(answer, steps)
            stack.append((x, steps))
        return answer
