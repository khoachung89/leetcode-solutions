class Solution:
    def nthUglyNumber(self, n: int) -> int:
        ugly = [1] * n
        i2 = i3 = i5 = 0  # next element to multiply by 2, 3, 5
        for k in range(1, n):
            c2, c3, c5 = ugly[i2] * 2, ugly[i3] * 3, ugly[i5] * 5
            nxt = min(c2, c3, c5)
            ugly[k] = nxt
            # advance every pointer that produced nxt, so duplicates are skipped
            if nxt == c2:
                i2 += 1
            if nxt == c3:
                i3 += 1
            if nxt == c5:
                i5 += 1
        return ugly[n - 1]
