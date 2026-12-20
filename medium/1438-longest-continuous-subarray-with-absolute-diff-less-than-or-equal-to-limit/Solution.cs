public class Solution
{
    public int LongestSubarray(int[] nums, int limit)
    {
        var maxq = new LinkedList<int>(); // non-increasing values: First is the window max
        var minq = new LinkedList<int>(); // non-decreasing values: First is the window min
        int left = 0, best = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            int x = nums[right];
            while (maxq.Count > 0 && maxq.Last.Value < x) maxq.RemoveLast();
            maxq.AddLast(x);
            while (minq.Count > 0 && minq.Last.Value > x) minq.RemoveLast();
            minq.AddLast(x);
            // Shrink from the left until max - min fits the limit.
            while (maxq.First.Value - minq.First.Value > limit)
            {
                if (nums[left] == maxq.First.Value) maxq.RemoveFirst();
                if (nums[left] == minq.First.Value) minq.RemoveFirst();
                left++;
            }
            best = Math.Max(best, right - left + 1);
        }
        return best;
    }
}
