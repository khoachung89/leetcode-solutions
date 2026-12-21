public class Solution
{
    private const long Cap = 1_000_000_000_000_000L; // above any possible left sum (at most 10^14)

    public int SmallestBalancedIndex(int[] nums)
    {
        int n = nums.Length;
        // suffix[i] = product of nums[i..], clamped to Cap + 1 once it is too large to matter.
        var suffix = new long[n + 1];
        suffix[n] = 1;
        for (int i = n - 1; i >= 0; i--)
            suffix[i] = suffix[i + 1] > Cap / nums[i] ? Cap + 1 : suffix[i + 1] * nums[i];
        long left = 0;
        for (int i = 0; i < n; i++)
        {
            if (left == suffix[i + 1]) return i;
            left += nums[i];
        }
        return -1;
    }
}
