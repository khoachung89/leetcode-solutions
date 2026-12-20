public class Solution
{
    public IList<string> WatchedVideosByFriends(IList<IList<string>> watchedVideos, int[][] friends, int id, int level)
    {
        // BFS from `id`, one whole level per round, to find people at exactly `level`.
        var seen = new HashSet<int> { id };
        var frontier = new List<int> { id };
        for (int k = 0; k < level; k++)
        {
            var next = new List<int>();
            foreach (int p in frontier)
            {
                foreach (int f in friends[p])
                {
                    if (seen.Add(f)) next.Add(f);
                }
            }
            frontier = next;
        }
        var freq = new Dictionary<string, int>();
        foreach (int p in frontier)
        {
            foreach (var v in watchedVideos[p])
            {
                freq[v] = freq.TryGetValue(v, out int c) ? c + 1 : 1;
            }
        }
        // Increasing frequency, ties broken alphabetically (ordinal order).
        var res = freq.Keys.ToList();
        res.Sort((a, b) =>
        {
            int d = freq[a].CompareTo(freq[b]);
            return d != 0 ? d : string.CompareOrdinal(a, b);
        });
        return res;
    }
}
