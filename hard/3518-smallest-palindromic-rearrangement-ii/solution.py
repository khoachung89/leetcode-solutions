class Solution:
    def smallestPalindrome(self, s: str, k: int) -> str:
        n = len(s)
        cnt = [0] * 26
        for ch in s[: n // 2]:  # half of every letter
            cnt[ord(ch) - 97] += 1
        mid = s[n // 2] if n % 2 else ""

        def binom(a: int, b: int) -> int:
            # C(a, b), capped: anything >= k is returned as k
            b = min(b, a - b)
            r = 1
            for i in range(b):
                r = r * (a - i) // (i + 1)
                if r >= k:
                    return k  # C(a, i) only grows while i <= a / 2
            return r

        def arrangements(total: int) -> int:
            # multinomial total! / prod(cnt!), capped at k
            r = 1
            for c in cnt:
                if c:
                    r *= binom(total, c)
                    if r >= k:
                        return k
                    total -= c
            return r

        remaining = n // 2
        if arrangements(remaining) < k:
            return ""
        half = []
        while remaining:
            for c in range(26):
                if cnt[c] == 0:
                    continue
                cnt[c] -= 1
                ways = arrangements(remaining - 1)
                if ways >= k:
                    half.append(chr(97 + c))
                    break
                k -= ways  # skip every half that starts with this letter
                cnt[c] += 1
            remaining -= 1
        h = "".join(half)
        return h + mid + h[::-1]
