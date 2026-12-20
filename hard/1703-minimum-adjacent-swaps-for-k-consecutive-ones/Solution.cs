public class Solution
{
    public int MinMoves(int[] nums, int k)
    {
        // q[i] = (position of the i-th one) - i; the window cost is sum |q[j] - median|.
        var q = new List<long>();
        for (int pos = 0; pos < nums.Length; pos++)
        {
            if (nums[pos] == 1) q.Add(pos - q.Count);
        }
        int m = q.Count;
        var pre = new long[m + 1];
        for (int i = 0; i < m; i++) pre[i + 1] = pre[i] + q[i];
        long best = long.MaxValue;
        for (int left = 0; left + k <= m; left++)
        {
            int right = left + k - 1;
            int mid = left + k / 2;
            long med = q[mid];
            long cost = med * (mid - left) - (pre[mid] - pre[left]);
            cost += pre[right + 1] - pre[mid + 1] - med * (right - mid);
            if (cost < best) best = cost;
        }
        return (int)best;
    }
}
