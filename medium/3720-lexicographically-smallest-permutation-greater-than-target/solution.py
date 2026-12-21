class Solution:
    def lexGreaterPermutation(self, s: str, target: str) -> str:
        n = len(s)
        cnt = [0] * 26
        for c in s:
            cnt[ord(c) - 97] += 1
        # longest prefix of target that the letters of s can spell
        p = 0
        while p < n and cnt[ord(target[p]) - 97] > 0:
            cnt[ord(target[p]) - 97] -= 1
            p += 1
        # try to keep target[:i] and put a bigger letter at i, longest i first
        for i in range(min(p, n - 1), -1, -1):
            if i < p:
                cnt[ord(target[i]) - 97] += 1  # give back target[i]; cnt now holds what is left after target[:i]
            t = ord(target[i]) - 97
            for c in range(t + 1, 26):
                if cnt[c] > 0:
                    cnt[c] -= 1
                    rest = "".join(chr(97 + x) * cnt[x] for x in range(26))
                    return target[:i] + chr(97 + c) + rest
        return ""
