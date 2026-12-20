public class Solution
{
    public int NumSpecialEquivGroups(string[] words)
    {
        // Swaps only move letters among even positions or among odd positions,
        // so a group is identified by the sorted even letters and the sorted odd letters.
        var keys = new HashSet<string>();
        foreach (var w in words)
        {
            var even = w.Where((_, i) => i % 2 == 0).OrderBy(c => c);
            var odd = w.Where((_, i) => i % 2 == 1).OrderBy(c => c);
            keys.Add(new string(even.ToArray()) + "|" + new string(odd.ToArray()));
        }
        return keys.Count;
    }
}
