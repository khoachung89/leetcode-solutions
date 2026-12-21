public class Solution
{
    public int MinLength(int[] nums, int k)
    {
        var count = new Dictionary<int, int>(); // value -> occurrences inside the window
        long distinctSum = 0;
        int best = int.MaxValue;
        int left = 0;
        for (int right = 0; right < nums.Length; right++)
        {
            int x = nums[right];
            int c = count.GetValueOrDefault(x) + 1;
            count[x] = c;
            if (c == 1) distinctSum += x;
            // shrink while the window still reaches k
            while (distinctSum >= k)
            {
                best = Math.Min(best, right - left + 1);
                int y = nums[left++];
                int cy = count[y] - 1;
                count[y] = cy;
                if (cy == 0) distinctSum -= y;
            }
        }
        return best == int.MaxValue ? -1 : best;
    }
}
