class Solution:
    def truncateSentence(self, s: str, k: int) -> str:
        # Walk until the k-th space; everything before it is the answer.
        for i, ch in enumerate(s):
            if ch == " ":
                k -= 1
                if k == 0:
                    return s[:i]
        return s
