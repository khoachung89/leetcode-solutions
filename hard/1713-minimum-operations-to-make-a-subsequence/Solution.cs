public class Solution
{
    public int MinOperations(int[] target, int[] arr)
    {
        var pos = new Dictionary<int, int>(); // target values are distinct
        for (int i = 0; i < target.Length; i++) pos[target[i]] = i;
        var tails = new List<int>(); // tails[L] = smallest tail of an increasing run of length L + 1
        foreach (int v in arr)
        {
            if (!pos.TryGetValue(v, out int i)) continue;
            int lo = 0, hi = tails.Count;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (tails[mid] < i) lo = mid + 1;
                else hi = mid;
            }
            if (lo == tails.Count) tails.Add(i);
            else tails[lo] = i;
        }
        return target.Length - tails.Count;
    }
}
