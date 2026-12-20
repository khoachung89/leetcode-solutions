from typing import List


class Solution:
    def findAnagrams(self, s: str, p: str) -> List[int]:
        m = len(p)
        if m > len(s):
            return []
        need = [0] * 26
        for ch in p:
            need[ord(ch) - 97] += 1
        window = [0] * 26
        # matched = letters whose window count equals the needed count
        matched = sum(1 for c in need if c == 0)
        result = []
        for right, ch in enumerate(s):
            i = ord(ch) - 97
            window[i] += 1
            if window[i] == need[i]:
                matched += 1
            elif window[i] == need[i] + 1:
                matched -= 1
            left = right - m
            if left >= 0:  # drop the letter that left the window
                j = ord(s[left]) - 97
                window[j] -= 1
                if window[j] == need[j]:
                    matched += 1
                elif window[j] == need[j] - 1:
                    matched -= 1
            if matched == 26:
                result.append(right - m + 1)
        return result
