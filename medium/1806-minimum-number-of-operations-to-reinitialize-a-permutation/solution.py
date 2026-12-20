class Solution:
    def reinitializePermutation(self, n: int) -> int:
        # follow where the value at position 1 moves; its cycle is the longest one
        half = n // 2
        pos, steps = 1, 0
        while True:
            pos = 2 * pos if pos < half else 2 * (pos - half) + 1
            steps += 1
            if pos == 1:
                return steps
