class Solution:
    def maxPartitionsAfterOperations(self, s: str, k: int) -> int:
        n = len(s)
        chars = [ord(ch) - 97 for ch in s]
        # order[p]: (position, letter) of the first occurrence of each letter in s[p:],
        # sorted by position
        order = [[] for _ in range(n + 1)]
        for p in range(n - 1, -1, -1):
            order[p] = [(p, chars[p])] + [t for t in order[p + 1] if t[1] != chars[p]]

        def end_from(p: int, mask: int) -> int:
            # first index j >= p where s[p..j] together with `mask` exceeds k letters
            count = bin(mask).count("1")
            for pos, letter in order[p]:
                if not mask >> letter & 1:
                    count += 1
                    if count > k:
                        return pos
            return n

        # suf[i]: partitions of s[i:] when a fresh partition starts at i
        suf = [0] * (n + 1)
        for i in range(n - 1, -1, -1):
            suf[i] = 1 + suf[end_from(i, 0)]

        best = suf[0]  # no change at all
        done, mask = 0, 0  # partitions closed before the current one, letters of the current one
        for i in range(n):
            bit = 1 << chars[i]
            if not mask & bit and bin(mask).count("1") == k:
                done, mask = done + 1, 0
            size = bin(mask).count("1")
            for c in range(26):
                cb = 1 << c
                if mask & cb or size < k:
                    # the new letter joins the current partition
                    total = done + 1 + suf[end_from(i + 1, mask | cb)]
                else:
                    # the new letter closes the current partition and opens another at i
                    total = done + 2 + suf[end_from(i + 1, cb)]
                best = max(best, total)
            mask |= bit
        return best
