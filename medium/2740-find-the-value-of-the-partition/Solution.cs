public class Solution
{
    public int FindValueOfPartition(int[] nums)
    {
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        int best = int.MaxValue;
        for (int i = 0; i + 1 < sorted.Length; i++) best = Math.Min(best, sorted[i + 1] - sorted[i]);
        return best;
    }
}
