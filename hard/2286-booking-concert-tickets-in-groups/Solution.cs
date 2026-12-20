public class BookMyShow
{
    private readonly int n, m;
    private readonly int[] free; // free seats per row
    private readonly int[] mx; // segment tree: max free seats in a range of rows
    private readonly long[] sm; // segment tree: total free seats in a range of rows (up to 5e13)
    private int first = 0; // every row before this one is full

    public BookMyShow(int n, int m)
    {
        this.n = n;
        this.m = m;
        free = new int[n];
        Array.Fill(free, m);
        mx = new int[4 * n];
        sm = new long[4 * n];
        Build(1, 0, n - 1);
    }

    private void Build(int node, int lo, int hi)
    {
        if (lo == hi)
        {
            mx[node] = m;
            sm[node] = m;
            return;
        }
        int mid = (lo + hi) / 2;
        Build(2 * node, lo, mid);
        Build(2 * node + 1, mid + 1, hi);
        Pull(node);
    }

    private void Pull(int node)
    {
        mx[node] = Math.Max(mx[2 * node], mx[2 * node + 1]);
        sm[node] = sm[2 * node] + sm[2 * node + 1];
    }

    private void SetRow(int node, int lo, int hi, int row, int value)
    {
        if (lo == hi)
        {
            mx[node] = value;
            sm[node] = value;
            return;
        }
        int mid = (lo + hi) / 2;
        if (row <= mid) SetRow(2 * node, lo, mid, row, value);
        else SetRow(2 * node + 1, mid + 1, hi, row, value);
        Pull(node);
    }

    // leftmost row <= maxRow with at least k free seats, or -1
    private int FirstFit(int node, int lo, int hi, int k, int maxRow)
    {
        if (lo > maxRow || mx[node] < k) return -1;
        if (lo == hi) return lo;
        int mid = (lo + hi) / 2;
        int r = FirstFit(2 * node, lo, mid, k, maxRow);
        return r != -1 ? r : FirstFit(2 * node + 1, mid + 1, hi, k, maxRow);
    }

    // total free seats in rows 0..maxRow
    private long SumUpTo(int node, int lo, int hi, int maxRow)
    {
        if (lo > maxRow) return 0;
        if (hi <= maxRow) return sm[node];
        int mid = (lo + hi) / 2;
        return SumUpTo(2 * node, lo, mid, maxRow) + SumUpTo(2 * node + 1, mid + 1, hi, maxRow);
    }

    public int[] Gather(int k, int maxRow)
    {
        int row = FirstFit(1, 0, n - 1, k, maxRow);
        if (row == -1) return Array.Empty<int>();
        int seat = m - free[row]; // seats are filled from the left
        free[row] -= k;
        SetRow(1, 0, n - 1, row, free[row]);
        return new[] { row, seat };
    }

    public bool Scatter(int k, int maxRow)
    {
        if (SumUpTo(1, 0, n - 1, maxRow) < k) return false;
        while (k > 0) // fill the lowest rows first; each row becomes full at most once
        {
            int take = Math.Min(k, free[first]);
            free[first] -= take;
            SetRow(1, 0, n - 1, first, free[first]);
            k -= take;
            if (free[first] == 0) first++;
        }
        return true;
    }
}
