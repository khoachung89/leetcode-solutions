public class Solution
{
    public IList<IList<string>> SuggestedProducts(string[] products, string searchWord)
    {
        var sorted = (string[])products.Clone();
        Array.Sort(sorted, StringComparer.Ordinal); // ordinal order, as on LeetCode
        var result = new List<IList<string>>();
        int start = 0;
        string prefix = "";
        foreach (char ch in searchWord)
        {
            prefix += ch;
            // Lower bound: the first product >= prefix, searching only from the previous start.
            int lo = start, hi = sorted.Length;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (string.CompareOrdinal(sorted[mid], prefix) < 0) lo = mid + 1;
                else hi = mid;
            }
            start = lo;
            var group = new List<string>();
            for (int i = start; i < Math.Min(start + 3, sorted.Length); i++)
            {
                if (!sorted[i].StartsWith(prefix, StringComparison.Ordinal)) break;
                group.Add(sorted[i]);
            }
            result.Add(group);
        }
        return result;
    }
}
