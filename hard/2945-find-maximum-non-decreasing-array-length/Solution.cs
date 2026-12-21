public class Solution
{
    public int FindMaximumLength(int[] nums)
    {
        int n = nums.Length;
        var pre = new long[n + 1];
        for (int i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
        // f[i]: most pieces for the prefix of length i; last[i]: the smallest
        // possible last piece sum among splits that reach f[i].
        var f = new int[n + 1];
        var last = new long[n + 1];
        // Split point j can be extended by nums[j..i) when pre[j] + last[j] <= pre[i].
        // Keep candidates whose key pre[j] + last[j] strictly increases.
        var q = new int[n + 1];
        int head = 0, tail = 1; // q[0] = 0
        for (int i = 1; i <= n; i++)
        {
            while (tail - head > 1 && pre[q[head + 1]] + last[q[head + 1]] <= pre[i]) head++;
            int j = q[head];
            f[i] = f[j] + 1;
            last[i] = pre[i] - pre[j];
            long key = pre[i] + last[i];
            while (tail > head && pre[q[tail - 1]] + last[q[tail - 1]] >= key) tail--;
            q[tail++] = i;
        }
        return f[n];
    }
}
