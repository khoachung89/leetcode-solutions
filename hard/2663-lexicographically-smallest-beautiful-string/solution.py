class Solution:
    def smallestBeautifulString(self, s: str, k: int) -> str:
        a = [ord(ch) - 97 for ch in s]
        n = len(a)

        def ok(i: int, c: int) -> bool:
            # no palindrome of length 2 or 3 may end at position i
            return (i < 1 or a[i - 1] != c) and (i < 2 or a[i - 2] != c)

        for i in range(n - 1, -1, -1):
            for c in range(a[i] + 1, k):
                if ok(i, c):
                    a[i] = c
                    # refill the tail with the smallest letters that keep it beautiful
                    for j in range(i + 1, n):
                        for d in range(k):
                            if ok(j, d):
                                a[j] = d
                                break
                    return "".join(chr(97 + x) for x in a)
        return ""
