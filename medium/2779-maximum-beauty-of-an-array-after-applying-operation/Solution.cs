public class Solution
{
    public int MaximumBeauty(int[] nums, int k)
    {
        var values = (int[])nums.Clone();
        Array.Sort(values);
        int best = 0, left = 0;
        for (int right = 0; right < values.Length; right++)
        {
            // two values can meet iff they differ by at most 2k
            while (values[right] - values[left] > 2 * k) left++;
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
