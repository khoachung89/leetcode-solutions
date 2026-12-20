class Solution:
    def minSwaps(self, s: str) -> int:
        # count the ']' that find no '[' to their left; each swap fixes two of them
        open_count = 0
        unmatched = 0
        for c in s:
            if c == "[":
                open_count += 1
            elif open_count > 0:
                open_count -= 1
            else:
                unmatched += 1
        return (unmatched + 1) // 2
