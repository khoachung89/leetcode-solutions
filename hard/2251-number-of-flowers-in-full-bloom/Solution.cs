public class Solution
{
    public int[] FullBloomFlowers(int[][] flowers, int[] people)
    {
        int n = flowers.Length;
        var starts = new int[n];
        var ends = new int[n];
        for (int i = 0; i < n; i++) { starts[i] = flowers[i][0]; ends[i] = flowers[i][1]; }
        Array.Sort(starts);
        Array.Sort(ends);
        var result = new int[people.Length];
        for (int i = 0; i < people.Length; i++)
        {
            int t = people[i];
            // blooming at t = (flowers started at or before t) - (flowers ended strictly before t)
            result[i] = Bound(starts, t, true) - Bound(ends, t, false);
        }
        return result;
    }

    // first index whose value is > t (strict) or >= t (not strict)
    private static int Bound(int[] arr, int t, bool strict)
    {
        int lo = 0, hi = arr.Length;
        while (lo < hi)
        {
            int mid = lo + (hi - lo) / 2;
            if (strict ? arr[mid] <= t : arr[mid] < t) lo = mid + 1; else hi = mid;
        }
        return lo;
    }
}
