public class SummaryRanges
{
    // Disjoint intervals [start, end] sorted by start; no two of them touch.
    private readonly List<int[]> iv = new();

    public SummaryRanges() { }

    public void AddNum(int value)
    {
        // i = first interval starting after value (binary search).
        int lo = 0, hi = iv.Count;
        while (lo < hi)
        {
            int mid = (lo + hi) >> 1;
            if (iv[mid][0] <= value) lo = mid + 1;
            else hi = mid;
        }
        int i = lo, left = i - 1;
        if (left >= 0 && iv[left][1] >= value) return; // already covered
        bool joinLeft = left >= 0 && iv[left][1] == value - 1;
        bool joinRight = i < iv.Count && iv[i][0] == value + 1;
        if (joinLeft && joinRight) // value bridges two intervals
        {
            iv[left][1] = iv[i][1];
            iv.RemoveAt(i);
        }
        else if (joinLeft) iv[left][1] = value;
        else if (joinRight) iv[i][0] = value;
        else iv.Insert(i, new[] { value, value });
    }

    public int[][] GetIntervals()
    {
        return iv.Select(p => new[] { p[0], p[1] }).ToArray();
    }
}
