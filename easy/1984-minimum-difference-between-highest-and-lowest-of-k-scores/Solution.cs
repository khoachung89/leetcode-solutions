public class Solution
{
    public int MinimumDifference(int[] nums, int k)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int best = int.MaxValue;
        for (int i = 0; i + k - 1 < a.Length; i++) best = Math.Min(best, a[i + k - 1] - a[i]);
        return best;
    }
}
