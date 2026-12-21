public class Solution
{
    public int LongestSubarray(int[] nums, int k)
    {
        int n = nums.Length, best = 0;
        for (int left = 0; left < n; left++)
        {
            long total = 0;
            var doubled = new HashSet<int>(); // residues of 2 * x inside the window
            for (int right = left; right < n; right++)
            {
                total += nums[right];
                doubled.Add(Mod(2L * nums[right], k));
                int r = Mod(total, k);
                if (r == 0 || doubled.Contains(r)) best = Math.Max(best, right - left + 1);
            }
        }
        return best;
    }

    private static int Mod(long x, int k) => (int)(((x % k) + k) % k);
}
