public class Solution
{
    private Dictionary<int, int> diff = new Dictionary<int, int>();
    private int bad;

    private void Add(int v, int d)
    {
        int old = diff.GetValueOrDefault(v), now = old + d;
        diff[v] = now;
        if (old == 0) bad++;
        else if (now == 0) bad--;
    }

    public int[] CountSuffix(int[] nums, int[] target)
    {
        int n = nums.Length, m = target.Length, tot = n + 1 + m;
        var s = new int[tot];
        for (int i = 0; i < n; i++) s[i] = nums[i];
        s[n] = -1;
        for (int j = 0; j < m; j++) s[n + 1 + j] = target[j];
        var z = new int[tot];
        int l = 0, r = 0;
        for (int i = 1; i < tot; i++)
        {
            if (i < r) z[i] = Math.Min(r - i, z[i - l]);
            while (i + z[i] < tot && s[z[i]] == s[i + z[i]]) z[i]++;
            if (i + z[i] > r) { l = i; r = i + z[i]; }
        }
        var runStart = new int[m];
        for (int j = 1; j < m; j++) runStart[j] = target[j - 1] >= target[j] ? runStart[j - 1] : j;
        diff = new Dictionary<int, int>();
        bad = 0;
        foreach (int v in nums) Add(v, 1);
        for (int j = 0; j < n; j++) Add(target[j], -1);
        var ans = new int[m - n + 1];
        for (int k = 0; k <= m - n; k++)
        {
            if (k > 0) { Add(target[k - 1], 1); Add(target[k + n - 1], -1); }
            if (bad == 0)
            {
                int hi = Math.Min(z[n + 1 + k], n - 1);
                int lo = Math.Max(runStart[k + n - 1], k) - k;
                ans[k] = Math.Max(0, hi - lo + 1);
            }
        }
        return ans;
    }
}
