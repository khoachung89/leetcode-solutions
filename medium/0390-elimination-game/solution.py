class Solution:
    def lastRemaining(self, n: int) -> int:
        head, step, remaining, from_left = 1, 1, n, True
        while remaining > 1:
            # The head moves when sweeping from the left, or from the right
            # with an odd count (then the first number is removed too).
            if from_left or remaining % 2 == 1:
                head += step
            remaining //= 2
            step *= 2
            from_left = not from_left
        return head
