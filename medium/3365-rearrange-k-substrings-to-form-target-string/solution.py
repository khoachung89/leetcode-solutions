from collections import Counter


class Solution:
    def isPossibleToRearrange(self, s: str, t: str, k: int) -> bool:
        m = len(s) // k
        chunks_s = Counter(s[i:i + m] for i in range(0, len(s), m))
        chunks_t = Counter(t[i:i + m] for i in range(0, len(t), m))
        return chunks_s == chunks_t
