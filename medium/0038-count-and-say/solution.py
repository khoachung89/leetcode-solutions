class Solution:
    def countAndSay(self, n: int) -> str:
        s = "1"
        for _ in range(n - 1):
            parts = []
            i = 0
            while i < len(s):
                # extend j over the run of equal digits starting at i
                j = i
                while j < len(s) and s[j] == s[i]:
                    j += 1
                parts.append(str(j - i) + s[i])
                i = j
            s = "".join(parts)
        return s
