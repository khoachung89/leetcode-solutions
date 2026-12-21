public class Solution
{
    public int MinAdjacentSwaps(int[] nums, int a, int b)
    {
        const long MOD = 1_000_000_007;
        // Label each value 0 (< a), 1 (in [a, b]) or 2 (> b) and count inversions of the labels.
        var seen = new long[3];
        long swaps = 0;
        foreach (int v in nums)
        {
            int label = v < a ? 0 : v <= b ? 1 : 2;
            for (int higher = label + 1; higher < 3; higher++) swaps += seen[higher];
            seen[label]++;
        }
        return (int)(swaps % MOD);
    }
}
