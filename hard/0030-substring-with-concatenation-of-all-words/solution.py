from collections import Counter
from typing import List


class Solution:
    def findSubstring(self, s: str, words: List[str]) -> List[int]:
        L, n = len(words[0]), len(words)
        need = Counter(words)
        result = []
        # words line up on one of L "tracks": starts offset, offset + L, offset + 2L, ...
        for offset in range(L):
            window = Counter()
            left = offset
            count = 0  # words currently in the window
            for right in range(offset, len(s) - L + 1, L):
                w = s[right:right + L]
                if w not in need:
                    # no valid window can contain w: restart after it
                    window.clear()
                    count = 0
                    left = right + L
                    continue
                window[w] += 1
                count += 1
                while window[w] > need[w]:  # too many copies of w: shrink from the left
                    window[s[left:left + L]] -= 1
                    left += L
                    count -= 1
                if count == n:
                    result.append(left)
                    window[s[left:left + L]] -= 1  # slide one word forward
                    left += L
                    count -= 1
        return result
