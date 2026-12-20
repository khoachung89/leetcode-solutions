class Solution:
    def primePalindrome(self, n: int) -> int:
        # Every even-length palindrome is divisible by 11, so apart from 11 itself only
        # odd-length palindromes can be prime.
        if 8 <= n <= 11:
            return 11

        def is_prime(x: int) -> bool:
            if x < 2:
                return False
            if x % 2 == 0:
                return x == 2
            d = 3
            while d * d <= x:
                if x % d == 0:
                    return False
                d += 2
            return True

        # Mirroring the root 1, 2, 3, ... (without repeating its last digit) yields the
        # odd-length palindromes in increasing order.
        root = 1
        while True:
            s = str(root)
            p = int(s + s[-2::-1])
            if p >= n and is_prime(p):
                return p
            root += 1
