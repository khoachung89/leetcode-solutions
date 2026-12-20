public class Solution
{
    public int ShortestSubarray(int[] nums, int k)
    {
        int n = nums.Length;
        var prefix = new long[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
        int best = n + 1;
        var dq = new int[n + 1]; // start indices with strictly increasing prefix values
        int head = 0, tail = 0;
        for (int j = 0; j <= n; j++)
        {
            // Any start whose window already reaches k is done: later ends only give longer windows.
            while (head < tail && prefix[j] - prefix[dq[head]] >= k)
            {
                best = Math.Min(best, j - dq[head]);
                head++;
            }
            // A start with a prefix >= prefix[j] is worse than j itself (larger and earlier).
            while (head < tail && prefix[dq[tail - 1]] >= prefix[j]) tail--;
            dq[tail++] = j;
        }
        return best <= n ? best : -1;
    }
}
