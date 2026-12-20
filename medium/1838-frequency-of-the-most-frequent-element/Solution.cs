public class Solution
{
    public int MaxFrequency(int[] nums, int k)
    {
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        int left = 0, best = 0;
        long windowSum = 0;
        for (int right = 0; right < sorted.Length; right++)
        {
            long target = sorted[right];
            windowSum += target;
            // cost to raise every value in the window to `target`
            while (target * (right - left + 1) - windowSum > k)
            {
                windowSum -= sorted[left++];
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
