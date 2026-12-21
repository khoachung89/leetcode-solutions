public class Solution
{
    public int MinSetBits(int[] nums, int k)
    {
        int n = nums.Length;
        var pre = (int[])nums.Clone();
        var suf = (int[])nums.Clone();
        for (int i = 1; i < n; i++) if (i % k != 0) pre[i] &= pre[i - 1];
        for (int i = n - 2; i >= 0; i--) if ((i + 1) % k != 0) suf[i] &= suf[i + 1];
        int mx = 0;
        var xs = new List<int>();
        for (int i = 0; i + k <= n; i++)
        {
            int x = suf[i] & pre[i + k - 1];
            if (x == 0) return -1;
            xs.Add(x);
            mx = Math.Max(mx, x);
        }
        int bits = 0;
        while ((1 << bits) <= mx) bits++;
        int size = 1 << bits, full = size - 1;
        var has = new bool[size];
        foreach (int x in xs) has[x] = true;
        for (int b = 0; b < bits; b++)
        {
            int step = 1 << b;
            for (int i = 0; i < size; i++) if ((i & step) != 0 && has[i ^ step]) has[i] = true;
        }
        var pc = new int[size];
        for (int i = 1; i < size; i++) pc[i] = pc[i >> 1] + (i & 1);
        int best = bits;
        for (int y = 1; y <= full; y++) if (pc[y] < best && !has[full ^ y]) best = pc[y];
        return best;
    }
}
