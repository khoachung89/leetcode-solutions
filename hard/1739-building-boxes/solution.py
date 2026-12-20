class Solution:
    def minimumBoxes(self, n: int) -> int:
        # Largest full corner pyramid: k layers hold 1 + 3 + 6 + ... = k(k+1)(k+2)/6 boxes.
        k = 0
        total = 0
        while total + (k + 1) * (k + 2) // 2 <= n:
            k += 1
            total += k * (k + 1) // 2
        floor = k * (k + 1) // 2
        rest = n - total
        # Each extra floor box j (j = 1, 2, ...) lets j more boxes stand in its diagonal column.
        j = 0
        while rest > 0:
            j += 1
            floor += 1
            rest -= j
        return floor
