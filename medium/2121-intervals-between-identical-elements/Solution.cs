public class Solution
{
    public long[] GetDistances(int[] arr)
    {
        var groups = new Dictionary<int, List<int>>(); // value -> indices in increasing order
        for (int i = 0; i < arr.Length; i++)
        {
            if (!groups.TryGetValue(arr[i], out var list)) groups[arr[i]] = list = new List<int>();
            list.Add(i);
        }

        var result = new long[arr.Length];
        foreach (var idx in groups.Values)
        {
            long total = 0;
            foreach (int i in idx) total += i;
            long before = 0; // sum of the indices to the left of the current one
            int cnt = idx.Count;
            for (int k = 0; k < cnt; k++)
            {
                long i = idx[k];
                long after = total - before - i;
                result[i] = (i * k - before) + (after - i * (cnt - k - 1));
                before += i;
            }
        }
        return result;
    }
}
