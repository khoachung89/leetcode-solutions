class Solution:
    def minLengthAfterRemovals(self, s: str) -> int:
        # every removal deletes as many 'a' as 'b', and while both letters remain
        # some adjacent "ab" or "ba" can always be removed
        a = s.count("a")
        return abs(a - (len(s) - a))
