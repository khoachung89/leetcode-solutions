public class RangeFreqQuery
{
    // value -> sorted list of the indexes where it occurs
    private readonly Dictionary<int, List<int>> pos = new();

    public RangeFreqQuery(int[] arr)
    {
        for (int i = 0; i < arr.Length; i++)
        {
            if (!pos.TryGetValue(arr[i], out var list)) pos[arr[i]] = list = new List<int>();
            list.Add(i);
        }
    }

    public int Query(int left, int right, int value)
    {
        if (!pos.TryGetValue(value, out var idx)) return 0;
        return LowerBound(idx, right + 1) - LowerBound(idx, left);
    }

    // first position in sorted a whose item is >= target
    private static int LowerBound(List<int> a, int target)
    {
        int lo = 0, hi = a.Count;
        while (lo < hi)
        {
            int mid = (lo + hi) >> 1;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
