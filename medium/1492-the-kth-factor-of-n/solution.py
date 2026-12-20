class Solution:
    def kthFactor(self, n: int, k: int) -> int:
        # Small factors i <= sqrt(n), ascending.
        i = 1
        while i * i <= n:
            if n % i == 0:
                k -= 1
                if k == 0:
                    return i
            i += 1
        # Large partners n // i, ascending as i goes back down.
        i -= 1
        while i >= 1:
            if n % i == 0 and i * i != n:
                k -= 1
                if k == 0:
                    return n // i
            i -= 1
        return -1
