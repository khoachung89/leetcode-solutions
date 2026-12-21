class Solution:
    def lexPalindromicPermutation(self, s: str, target: str) -> str:
        n = len(s)
        cnt = [0] * 26
        for ch in s:
            cnt[ord(ch) - 97] += 1
        odd = [c for c in range(26) if cnt[c] % 2]
        if len(odd) > (n % 2):
            return ""
        mid = chr(odd[0] + 97) if odd else ""
        half = [c // 2 for c in cnt]
        h = n // 2

        def build(first: str) -> str:
            return first + mid + first[::-1]

        # how long a prefix of target the half can copy
        avail = half[:]
        p = 0
        while p < h and avail[ord(target[p]) - 97] > 0:
            avail[ord(target[p]) - 97] -= 1
            p += 1

        if p == h:
            cand = build(target[:h])
            if cand > target:
                return cand

        # first difference at position i < h with a larger letter there
        for i in range(min(p, h - 1), -1, -1):
            avail = half[:]
            for ch in target[:i]:
                avail[ord(ch) - 97] -= 1
            t = ord(target[i]) - 97
            for c in range(t + 1, 26):
                if avail[c] > 0:
                    avail[c] -= 1
                    rest = "".join(chr(x + 97) * avail[x] for x in range(26))
                    return build(target[:i] + chr(c + 97) + rest)
        return ""
