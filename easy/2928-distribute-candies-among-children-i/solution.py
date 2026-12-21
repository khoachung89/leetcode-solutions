class Solution:
    def distributeCandies(self, n: int, limit: int) -> int:
        def ways(m: int) -> int:
            # Ways to split m candies among 3 children with no upper limit.
            return (m + 2) * (m + 1) // 2 if m >= 0 else 0

        # Inclusion-exclusion over the children that get more than `limit`.
        over = limit + 1
        return ways(n) - 3 * ways(n - over) + 3 * ways(n - 2 * over) - ways(n - 3 * over)
