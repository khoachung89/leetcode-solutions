public class RangeModule
{
    // Tracked numbers as sorted, disjoint, non-touching half-open intervals [starts[i], ends[i]).
    private readonly List<int> starts = new();
    private readonly List<int> ends = new();

    // First index whose value is >= x (strict = false) or > x (strict = true).
    private static int Bound(List<int> arr, int x, bool strict)
    {
        int lo = 0, hi = arr.Count;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (arr[mid] < x || (strict && arr[mid] == x)) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public void AddRange(int left, int right)
    {
        // Intervals i .. j-1 overlap or touch [left, right): end >= left and start <= right.
        int i = Bound(ends, left, false);
        int j = Bound(starts, right, true);
        if (i < j)
        {
            left = Math.Min(left, starts[i]);
            right = Math.Max(right, ends[j - 1]);
        }
        starts.RemoveRange(i, j - i);
        ends.RemoveRange(i, j - i);
        starts.Insert(i, left);
        ends.Insert(i, right);
    }

    public bool QueryRange(int left, int right)
    {
        // The only candidate is the last interval starting at or before left.
        int i = Bound(starts, left, true) - 1;
        return i >= 0 && ends[i] >= right;
    }

    public void RemoveRange(int left, int right)
    {
        // Intervals i .. j-1 really overlap [left, right): end > left and start < right.
        int i = Bound(ends, left, true);
        int j = Bound(starts, right, false);
        if (i >= j) return;
        var newStarts = new List<int>();
        var newEnds = new List<int>();
        if (starts[i] < left) { newStarts.Add(starts[i]); newEnds.Add(left); } // left part sticks out
        if (ends[j - 1] > right) { newStarts.Add(right); newEnds.Add(ends[j - 1]); } // right part sticks out
        starts.RemoveRange(i, j - i);
        ends.RemoveRange(i, j - i);
        starts.InsertRange(i, newStarts);
        ends.InsertRange(i, newEnds);
    }
}
