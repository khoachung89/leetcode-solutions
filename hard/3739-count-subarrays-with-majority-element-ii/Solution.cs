public class Solution
{
    public long CountMajoritySubarrays(int[] nums, int target)
    {
        // +1 for target, -1 otherwise; subarray (i, j] is good iff P[j] > P[i].
        // P moves by exactly 1 per step, so the number of earlier prefixes
        // strictly below the current one can be updated in O(1).
        int n = nums.Length;
        int off = n;
        var cnt = new int[2 * n + 2];
        cnt[off] = 1; // empty prefix
        int bal = 0;
        long below = 0;
        long ans = 0;
        foreach (int x in nums)
        {
            if (x == target)
            {
                below += cnt[bal + off];
                bal++;
            }
            else
            {
                bal--;
                below -= cnt[bal + off];
            }
            ans += below;
            cnt[bal + off]++;
        }
        return ans;
    }
}
