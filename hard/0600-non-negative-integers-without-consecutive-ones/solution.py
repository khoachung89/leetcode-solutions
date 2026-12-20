class Solution:
    def findIntegers(self, n: int) -> int:
        # fib[k] = number of k-bit strings (leading zeros allowed) with no "11".
        fib = [1, 2]
        for _ in range(2, 32):
            fib.append(fib[-1] + fib[-2])
        count, prev = 0, 0
        for k in range(30, -1, -1):
            if n >> k & 1:
                # Put 0 here instead: the k lower bits are then free (no "11" inside).
                count += fib[k]
                if prev:
                    return count  # n itself has "11"; every valid number <= n is counted
                prev = 1
            else:
                prev = 0
        return count + 1  # n itself is valid
