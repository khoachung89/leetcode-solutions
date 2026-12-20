class Solution:
    def numberOfMatches(self, n: int) -> int:
        # Every match knocks out exactly one team, and n - 1 teams must go.
        return n - 1
