public class CountIntervals
{
    // disjoint intervals sorted by start; ends are then sorted too
    private readonly List<int> starts = new();
    private readonly List<int> ends = new();
    private int total = 0;

    // first index whose value is >= x (strict: > x)
    private static int LowerBound(List<int> arr, int x, bool strict)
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

    public CountIntervals() { }

    public void Add(int left, int right)
    {
        int i = LowerBound(ends, left, false); // first interval that ends at or after left
        int j = LowerBound(starts, right, true); // first interval that starts after right
        if (i < j) // intervals i..j-1 overlap [left, right]: merge them
        {
            left = Math.Min(left, starts[i]);
            right = Math.Max(right, ends[j - 1]);
            for (int k = i; k < j; k++) total -= ends[k] - starts[k] + 1;
            starts.RemoveRange(i, j - i);
            ends.RemoveRange(i, j - i);
        }
        starts.Insert(i, left);
        ends.Insert(i, right);
        total += right - left + 1;
    }

    public int Count()
    {
        return total;
    }
}
