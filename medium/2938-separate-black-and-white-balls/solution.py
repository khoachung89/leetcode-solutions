class Solution:
    def minimumSteps(self, s: str) -> int:
        steps = 0
        ones = 0  # black balls seen so far
        for ch in s:
            if ch == "1":
                ones += 1
            else:
                # This white ball must hop over every black ball to its left.
                steps += ones
        return steps
