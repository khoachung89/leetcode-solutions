class Solution:
    def consecutiveNumbersSum(self, n: int) -> int:
        # k consecutive numbers starting at a sum to k*a + k*(k-1)/2.
        # So a = (n - k*(k-1)/2) / k must be a positive integer.
        count = 0
        k = 1
        while k * (k - 1) // 2 < n:
            if (n - k * (k - 1) // 2) % k == 0:
                count += 1
            k += 1
        return count
