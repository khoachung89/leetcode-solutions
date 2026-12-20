class Solution:
    def rotatedDigits(self, n: int) -> int:
        # kind[x]: 0 = has a digit that cannot rotate, 1 = rotates to itself, 2 = good
        digit_kind = [1, 1, 2, 0, 0, 2, 2, 0, 1, 2]
        kind = [0] * (n + 1)
        count = 0
        for x in range(n + 1):
            if x < 10:
                kind[x] = digit_kind[x]
            else:
                a, b = kind[x // 10], digit_kind[x % 10]
                kind[x] = 0 if a == 0 or b == 0 else max(a, b)
            if x > 0 and kind[x] == 2:
                count += 1
        return count
