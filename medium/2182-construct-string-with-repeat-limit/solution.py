class Solution:
    def repeatLimitedString(self, s: str, repeatLimit: int) -> str:
        cnt = [0] * 26
        for ch in s:
            cnt[ord(ch) - 97] += 1
        out = []
        i = 25
        while i >= 0:
            if cnt[i] == 0:
                i -= 1
                continue
            take = min(cnt[i], repeatLimit)
            out.append(chr(97 + i) * take)
            cnt[i] -= take
            if cnt[i] == 0:
                continue
            # The largest letter still has copies: insert one smaller letter as a separator.
            j = i - 1
            while j >= 0 and cnt[j] == 0:
                j -= 1
            if j < 0:
                break
            out.append(chr(97 + j))
            cnt[j] -= 1
        return "".join(out)
