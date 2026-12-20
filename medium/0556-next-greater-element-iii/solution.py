class Solution:
    def nextGreaterElement(self, n: int) -> int:
        d = list(str(n))
        # 1. Rightmost position whose digit is smaller than the digit after it.
        i = len(d) - 2
        while i >= 0 and d[i] >= d[i + 1]:
            i -= 1
        if i < 0:
            return -1  # digits never increase from the right: n is already the largest
        # 2. Swap it with the smallest larger digit to its right (the rightmost one).
        j = len(d) - 1
        while d[j] <= d[i]:
            j -= 1
        d[i], d[j] = d[j], d[i]
        # 3. The suffix is non-increasing; reverse it to make it as small as possible.
        d[i + 1:] = reversed(d[i + 1:])
        result = int("".join(d))
        return result if result <= 2**31 - 1 else -1
