public class Solution
{
    public int[] MinBitwiseArray(IList<int> nums)
    {
        var ans = new int[nums.Count];
        for (int i = 0; i < nums.Count; i++)
        {
            int p = nums[i];
            // x | (x + 1) is always odd, so an even target is impossible.
            if (p % 2 == 0) { ans[i] = -1; continue; }
            // Clear the highest bit of the run of trailing ones of p.
            int t = 0;
            while (((p >> t) & 1) == 1) t++;
            ans[i] = p - (1 << (t - 1));
        }
        return ans;
    }
}
