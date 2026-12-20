class Solution:
    def reachNumber(self, target: int) -> int:
        target = abs(target)  # the walk is symmetric
        k = 0
        total = 0
        # Stop at the first k whose sum reaches the target with an even excess:
        # flipping the step excess/2 removes exactly that excess.
        while total < target or (total - target) % 2:
            k += 1
            total += k
        return k
