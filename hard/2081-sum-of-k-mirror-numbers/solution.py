class Solution:
    def kMirror(self, k: int, n: int) -> int:
        def is_base_k_palindrome(v: int) -> bool:
            digits = []
            while v:
                digits.append(v % k)
                v //= k
            return digits == digits[::-1]

        total = 0
        found = 0
        length = 1
        while True:
            # Every decimal palindrome of this length, in increasing order, comes from its left half.
            half = (length + 1) // 2
            for left in range(10 ** (half - 1), 10 ** half):
                rest = left // 10 if length % 2 else left  # odd length: the middle digit is not mirrored
                v = left
                while rest:
                    v = v * 10 + rest % 10
                    rest //= 10
                if is_base_k_palindrome(v):
                    total += v
                    found += 1
                    if found == n:
                        return total
            length += 1
