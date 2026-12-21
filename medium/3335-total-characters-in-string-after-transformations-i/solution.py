class Solution:
    def lengthAfterTransformations(self, s: str, t: int) -> int:
        MOD = 10**9 + 7
        cnt = [0] * 26
        for ch in s:
            cnt[ord(ch) - 97] += 1
        for _ in range(t):
            nxt = [0] * 26
            for c in range(25):
                nxt[c + 1] = cnt[c]  # every letter but 'z' moves one step up
            z = cnt[25]  # each 'z' becomes "ab"
            nxt[0] = z
            nxt[1] = (nxt[1] + z) % MOD
            cnt = nxt
        return sum(cnt) % MOD
