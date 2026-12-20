public class Solution
{
    public IList<string> SubdomainVisits(string[] cpdomains)
    {
        var counts = new Dictionary<string, int>();
        foreach (var entry in cpdomains)
        {
            var space = entry.IndexOf(' ');
            int visits = int.Parse(entry[..space]);
            string domain = entry[(space + 1)..];
            var parts = domain.Split('.');
            for (int i = 0; i < parts.Length; i++)
            {
                string sub = string.Join(".", parts, i, parts.Length - i); // every suffix is a (sub)domain
                counts[sub] = counts.GetValueOrDefault(sub) + visits;
            }
        }
        return counts.Select(kv => $"{kv.Value} {kv.Key}").ToList();
    }
}
