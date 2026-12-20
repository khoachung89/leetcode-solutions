from typing import List


class Solution:
    def commonChars(self, words: List[str]) -> List[str]:
        # common[ch] = smallest number of times ch appears in any word seen so far
        common = [float("inf")] * 26
        for w in words:
            cnt = [0] * 26
            for ch in w:
                cnt[ord(ch) - 97] += 1
            for i in range(26):
                common[i] = min(common[i], cnt[i])
        return [chr(97 + i) for i in range(26) for _ in range(common[i])]
