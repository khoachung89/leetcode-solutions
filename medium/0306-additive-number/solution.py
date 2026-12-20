class Solution:
    def isAdditive(self, num: str) -> bool:
        n = len(num)

        def add(a: str, b: str) -> str:
            """Add two non-negative decimal strings (no overflow at any length)."""
            i, j, carry, out = len(a) - 1, len(b) - 1, 0, []
            while i >= 0 or j >= 0 or carry:
                d = carry
                if i >= 0:
                    d += ord(a[i]) - 48
                    i -= 1
                if j >= 0:
                    d += ord(b[j]) - 48
                    j -= 1
                out.append(chr(48 + d % 10))
                carry = d // 10
            return "".join(reversed(out))

        def follows(a: str, b: str, start: int) -> bool:
            """Does the rest of num, from start, continue the sequence a, b, ...?"""
            while start < n:
                c = add(a, b)
                if not num.startswith(c, start):
                    return False
                start += len(c)
                a, b = b, c
            return True

        # The first two numbers fix the whole sequence, so try every pair of lengths.
        for i in range(1, n):
            if i > 1 and num[0] == "0":
                break  # first number would have a leading zero
            for j in range(1, n - i):
                if j > 1 and num[i] == "0":
                    break  # second number would have a leading zero
                if follows(num[:i], num[i:i + j], i + j):
                    return True
        return False
