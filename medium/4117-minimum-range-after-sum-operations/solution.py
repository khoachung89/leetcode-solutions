class Solution:
    def minRange(self, a: int, b: int, c: int) -> int:
        x, y, z = sorted((a, b, c))
        # No operation: z - x. After any operation the replaced value is the
        # largest and the range equals the larger of the other two; the best
        # first move replaces z, giving y, and later moves never go lower.
        return min(z - x, y)
