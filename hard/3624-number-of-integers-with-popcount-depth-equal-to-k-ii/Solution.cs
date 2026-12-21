using System.Numerics;

public class Solution
{
    public int[] PopcountDepth(long[] nums, long[][] queries)
    {
        static int Depth(long x)
        {
            int d = 0;
            while (x != 1) { x = BitOperations.PopCount((ulong)x); d++; }
            return d;
        }

        int n = nums.Length;
        const int D = 6; // depths 0..5 are possible for x <= 10^15
        var trees = new int[D][];
        for (int i = 0; i < D; i++) trees[i] = new int[n + 1];
        void Add(int[] t, int i, int delta) { for (i++; i <= n; i += i & -i) t[i] += delta; }
        int Prefix(int[] t, int i) { int s = 0; for (; i > 0; i -= i & -i) s += t[i]; return s; }

        var cur = new int[n];
        for (int i = 0; i < n; i++)
        {
            cur[i] = Depth(nums[i]);
            Add(trees[cur[i]], i, 1);
        }

        var outList = new List<int>();
        foreach (var q in queries)
        {
            if (q[0] == 1)
            {
                int l = (int)q[1], r = (int)q[2], kk = (int)q[3];
                outList.Add(kk >= D ? 0 : Prefix(trees[kk], r + 1) - Prefix(trees[kk], l));
            }
            else
            {
                int idx = (int)q[1];
                int d = Depth(q[2]);
                if (d != cur[idx])
                {
                    Add(trees[cur[idx]], idx, -1);
                    Add(trees[d], idx, 1);
                    cur[idx] = d;
                }
            }
        }
        return outList.ToArray();
    }
}
