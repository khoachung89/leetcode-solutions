public class Solution
{
    private static int[] SubsetSums(int[] arr)
    {
        var sums = new int[1 << arr.Length];
        for (int mask = 1; mask < sums.Length; mask++)
        {
            int low = mask & -mask;
            sums[mask] = sums[mask ^ low] + arr[System.Numerics.BitOperations.TrailingZeroCount(low)];
        }
        return sums;
    }

    public bool SplitArraySameAverage(int[] nums)
    {
        int n = nums.Length;
        if (n < 2) return false;
        int total = nums.Sum();
        // Shift so the overall average is 0: a part has the same average iff its shifted sum is 0.
        int[] vals = nums.Select(x => x * n - total).ToArray();
        int half = n / 2;
        int[] ls = SubsetSums(vals[..half]), rs = SubsetSums(vals[half..]);
        int fullLeft = ls.Length - 1, fullRight = rs.Length - 1;
        var seen = new HashSet<int>();
        for (int mask = 1; mask <= fullLeft; mask++)
        {
            if (ls[mask] == 0) return true; // a non-empty part of the left half alone
            if (mask != fullLeft) seen.Add(ls[mask]);
        }
        for (int mask = 1; mask <= fullRight; mask++)
        {
            if (rs[mask] == 0) return true; // a non-empty part of the right half alone
            if (mask != fullRight && seen.Contains(-rs[mask])) return true; // one piece from each half
        }
        return false;
    }
}
