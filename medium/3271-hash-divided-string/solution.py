class Solution:
    def stringHash(self, s: str, k: int) -> str:
        result = []
        for start in range(0, len(s), k):
            # sum of letter indexes in this chunk, folded back into a letter
            total = sum(ord(c) - ord("a") for c in s[start : start + k])
            result.append(chr(ord("a") + total % 26))
        return "".join(result)
