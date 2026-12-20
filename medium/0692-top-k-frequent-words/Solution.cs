public class Solution
{
    public IList<string> TopKFrequent(string[] words, int k)
    {
        var count = new Dictionary<string, int>();
        foreach (var w in words) count[w] = count.GetValueOrDefault(w) + 1;
        // Order: higher count first, then alphabetical (ordinal, not culture-aware).
        var unique = count.Keys.ToList();
        unique.Sort((a, b) =>
        {
            int byCount = count[b].CompareTo(count[a]);
            return byCount != 0 ? byCount : string.CompareOrdinal(a, b);
        });
        return unique.Take(k).ToList();
    }
}
