public class Solution
{
    private sealed class Fenwick
    {
        private readonly long[] tree;
        private readonly int n;
        private readonly int log = 1;

        public Fenwick(int n)
        {
            this.n = n;
            tree = new long[n + 1];
            while ((1 << log) <= n) log++;
        }

        public void Add(int i, long delta) // 1-based
        {
            for (; i <= n; i += i & -i) tree[i] += delta;
        }

        public long Prefix(int i) // sum of positions 1..i
        {
            long total = 0;
            for (; i > 0; i -= i & -i) total += tree[i];
            return total;
        }

        public int Kth(long k) // smallest position whose prefix sum reaches k
        {
            int pos = 0;
            for (int b = log; b >= 0; b--)
            {
                int nxt = pos + (1 << b);
                if (nxt <= n && tree[nxt] < k)
                {
                    pos = nxt;
                    k -= tree[nxt];
                }
            }
            return pos + 1;
        }
    }

    private int n;
    private Fenwick breaks = null!, runCount = null!, runSum = null!;
    private bool[] isBreak = null!;

    public IList<int> NumberOfAlternatingGroups(int[] colors, int[][] queries)
    {
        n = colors.Length;
        breaks = new Fenwick(n);   // position b+1 holds 1 when colors[b] == colors[b+1]
        runCount = new Fenwick(n); // by run length: how many runs
        runSum = new Fenwick(n);   // by run length: total length
        isBreak = new bool[n];

        for (int i = 0; i < n; i++)
            if (colors[i] == colors[(i + 1) % n]) AddBreak(i);

        var answer = new List<int>();
        foreach (var q in queries)
        {
            if (q[0] == 1)
            {
                int size = q[1];
                if (breaks.Prefix(n) == 0)
                {
                    answer.Add(n);
                    continue;
                }
                long cnt = runCount.Prefix(n) - runCount.Prefix(size - 1);
                long total = runSum.Prefix(n) - runSum.Prefix(size - 1);
                answer.Add((int)(total - (size - 1) * cnt));
            }
            else
            {
                int idx = q[1], color = q[2];
                if (colors[idx] == color) continue;
                int[] spots = { (idx - 1 + n) % n, idx };
                foreach (int p in spots) if (isBreak[p]) RemoveBreak(p);
                colors[idx] = color;
                foreach (int p in spots) if (colors[p] == colors[(p + 1) % n]) AddBreak(p);
            }
        }
        return answer;
    }

    private int Gap(int a, int b)
    {
        int d = ((b - a) % n + n) % n;
        return d == 0 ? n : d;
    }

    private void ChangeRun(int len, int sign)
    {
        runCount.Add(len, sign);
        runSum.Add(len, (long)sign * len);
    }

    private (int Prev, int Next) Neighbours(int p)
    {
        long total = breaks.Prefix(n);
        long k = breaks.Prefix(p);
        int prev = (k > 0 ? breaks.Kth(k) : breaks.Kth(total)) - 1;
        long k2 = breaks.Prefix(p + 1);
        int next = (k2 < total ? breaks.Kth(k2 + 1) : breaks.Kth(1)) - 1;
        return (prev, next);
    }

    private void AddBreak(int p)
    {
        if (breaks.Prefix(n) == 0) ChangeRun(n, 1);
        else
        {
            var (q, r) = Neighbours(p);
            ChangeRun(Gap(q, r), -1);
            ChangeRun(Gap(q, p), 1);
            ChangeRun(Gap(p, r), 1);
        }
        breaks.Add(p + 1, 1);
        isBreak[p] = true;
    }

    private void RemoveBreak(int p)
    {
        breaks.Add(p + 1, -1);
        isBreak[p] = false;
        if (breaks.Prefix(n) == 0) ChangeRun(n, -1);
        else
        {
            var (q, r) = Neighbours(p);
            ChangeRun(Gap(q, p), -1);
            ChangeRun(Gap(p, r), -1);
            ChangeRun(Gap(q, r), 1);
        }
    }
}
