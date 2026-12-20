public class Solution
{
    public int CountCompleteSubarrays(int[] nums)
    {
        int total = nums.Distinct().Count();
        var cnt = new Dictionary<int, int>();
        int have = 0; // distinct values inside the window nums[left..right]
        int left = 0;
        int result = 0;
        foreach (int x in nums)
        {
            cnt[x] = cnt.GetValueOrDefault(x) + 1;
            if (cnt[x] == 1) have++;
            // Shrink while the window still holds every distinct value.
            while (have == total)
            {
                int y = nums[left++];
                if (--cnt[y] == 0) have--;
            }
            // Every start in 0..left-1 gives a complete subarray ending here.
            result += left;
        }
        return result;
    }
}
