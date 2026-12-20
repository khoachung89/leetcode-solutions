class Solution:
    def canConstruct(self, s: str, k: int) -> bool:
        if k > len(s):
            return False  # every palindrome needs at least one letter
        counts = [0] * 26
        for ch in s:
            counts[ord(ch) - 97] += 1
        odd = sum(c & 1 for c in counts)
        # Each palindrome can hold at most one letter with an odd count (its centre).
        return odd <= k
