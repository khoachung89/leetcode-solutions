public class Solution
{
    public int MinPairSum(int[] nums)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int best = 0;
        // pair the smallest remaining with the largest remaining
        for (int i = 0, j = a.Length - 1; i < j; i++, j--)
        {
            best = Math.Max(best, a[i] + a[j]);
        }
        return best;
    }
}
