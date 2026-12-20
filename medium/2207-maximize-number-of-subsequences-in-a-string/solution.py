class Solution:
    def maximumSubsequenceCount(self, text: str, pattern: str) -> int:
        first, second = pattern[0], pattern[1]
        pairs = count_first = count_second = 0
        for ch in text:
            if ch == second:
                pairs += count_first  # every earlier first-char pairs with this one
                count_second += 1
            if ch == first:
                count_first += 1
        # Insert first at the very front or second at the very end.
        return pairs + max(count_first, count_second)
