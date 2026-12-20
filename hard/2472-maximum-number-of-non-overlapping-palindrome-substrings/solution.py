class Solution:
    def maxPalindromes(self, s: str, k: int) -> int:
        def is_pal(lo: int, hi: int) -> bool:  # s[lo..hi] inclusive
            while lo < hi:
                if s[lo] != s[hi]:
                    return False
                lo += 1
                hi -= 1
            return True

        # Any palindrome of length >= k contains, around the same centre, one of
        # length k or k + 1 that ends no later. So only those two lengths matter,
        # and greedily taking the piece that ends first is optimal.
        n = len(s)
        count = 0
        i = 0
        while i + k <= n:
            if is_pal(i, i + k - 1):
                count += 1
                i += k
            elif i + k + 1 <= n and is_pal(i, i + k):
                count += 1
                i += k + 1
            else:
                i += 1
        return count
