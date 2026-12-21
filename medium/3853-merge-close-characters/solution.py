class Solution:
    def mergeCharacters(self, s: str, k: int) -> str:
        chars = list(s)
        merged = True
        while merged:
            merged = False
            n = len(chars)
            for i in range(n):
                for j in range(i + 1, min(n, i + k + 1)):
                    if chars[j] == chars[i]:
                        del chars[j]  # the right one merges into the left one
                        merged = True
                        break
                if merged:
                    break
        return "".join(chars)
