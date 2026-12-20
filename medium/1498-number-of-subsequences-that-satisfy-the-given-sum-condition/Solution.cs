public class Solution
{
    public int NumSubseq(int[] nums, int target)
    {
        const int MOD = 1_000_000_007;
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        var pow2 = new int[n];
        pow2[0] = 1;
        for (int i = 1; i < n; i++) pow2[i] = (int)(pow2[i - 1] * 2L % MOD);
        int left = 0, right = n - 1;
        long ans = 0;
        while (left <= right)
        {
            if (a[left] + a[right] <= target)
            {
                // a[left] is the minimum; any subset of (left, right] may join it.
                ans = (ans + pow2[right - left]) % MOD;
                left++;
            }
            else
            {
                right--;
            }
        }
        return (int)ans;
    }
}
