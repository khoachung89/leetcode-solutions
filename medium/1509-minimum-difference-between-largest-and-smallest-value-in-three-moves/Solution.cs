public class Solution
{
    public int MinDifference(int[] nums)
    {
        int n = nums.Length;
        if (n <= 4) return 0; // change up to three values to equal the remaining one
        int[] a = (int[])nums.Clone();
        Array.Sort(a);
        long best = long.MaxValue;
        // Remove i of the smallest and 3 - i of the largest values.
        for (int i = 0; i < 4; i++) best = Math.Min(best, (long)a[n - 4 + i] - a[i]);
        return (int)best;
    }
}
