class Solution:
    def threeFibonacciSum(self, n: int) -> bool:
        # slide a window of three consecutive Fibonacci numbers
        a, b, c = 0, 1, 1
        while a + b + c <= n:
            if a + b + c == n:
                return True
            a, b, c = b, c, b + c
        return False
