public class Solution
{
    public int DistributeCandies(int n, int limit)
    {
        // Inclusion-exclusion over the children that get more than limit.
        long over = limit + 1L;
        return (int)(Ways(n) - 3 * Ways(n - over) + 3 * Ways(n - 2 * over) - Ways(n - 3 * over));
    }

    // Ways to split m candies among 3 children with no upper limit.
    private static long Ways(long m) => m >= 0 ? (m + 2) * (m + 1) / 2 : 0;
}
