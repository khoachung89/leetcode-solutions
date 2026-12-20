class Solution:
    def maximum69Number(self, num: int) -> int:
        # Turning the most significant 6 into a 9 gives the largest gain.
        place, best = 1, -1
        n = num
        while n:
            if n % 10 == 6:
                best = place  # keeps the highest 6 seen so far
            n //= 10
            place *= 10
        return num + 3 * best if best > 0 else num
