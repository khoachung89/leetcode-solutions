public class Solution
{
    public int MinimumTeachings(int n, int[][] languages, int[][] friendships)
    {
        var known = languages.Select(langs => new HashSet<int>(langs)).ToArray();
        // users who are in at least one friendship without a shared language
        var stuck = new HashSet<int>();
        foreach (var f in friendships)
        {
            int u = f[0] - 1, v = f[1] - 1;
            if (!known[u].Overlaps(known[v]))
            {
                stuck.Add(u);
                stuck.Add(v);
            }
        }
        if (stuck.Count == 0) return 0;
        // teach the language already known by the most stuck users
        var speakers = new int[n + 1];
        foreach (int user in stuck)
        {
            foreach (int lang in known[user]) speakers[lang]++;
        }
        return stuck.Count - speakers.Max();
    }
}
