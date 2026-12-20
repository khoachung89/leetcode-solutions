class Solution:
    def brokenCalc(self, startValue: int, target: int) -> int:
        # Work backwards from target: halve when even, otherwise add 1.
        steps = 0
        while target > startValue:
            target = target // 2 if target % 2 == 0 else target + 1
            steps += 1
        # Below startValue only "subtract 1" (forward) / "add 1" (backward) is left.
        return steps + startValue - target
