public class Solution
{
    public int[] FairCandySwap(int[] aliceSizes, int[] bobSizes)
    {
        // After swapping x (Alice's) for y (Bob's) the totals match iff y - x = (sumB - sumA) / 2.
        long delta = (bobSizes.Sum(v => (long)v) - aliceSizes.Sum(v => (long)v)) / 2;
        var bob = new HashSet<int>(bobSizes);
        foreach (int x in aliceSizes)
        {
            long y = x + delta;
            if (y > 0 && y <= int.MaxValue && bob.Contains((int)y)) return new[] { x, (int)y };
        }
        return Array.Empty<int>();
    }
}
