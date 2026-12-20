public class Solution
{
    private readonly Dictionary<string, string> parent = new Dictionary<string, string>(); // email -> parent email

    private string Find(string x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public IList<IList<string>> AccountsMerge(IList<IList<string>> accounts)
    {
        parent.Clear();
        var owner = new Dictionary<string, string>(); // email -> name
        foreach (var account in accounts)
        {
            string name = account[0], first = account[1];
            for (int i = 1; i < account.Count; i++)
            {
                string email = account[i];
                if (!parent.ContainsKey(email))
                {
                    parent[email] = email;
                    owner[email] = name;
                }
                string ra = Find(first), rb = Find(email);
                if (ra != rb) parent[rb] = ra;
            }
        }

        var groups = new Dictionary<string, List<string>>();
        foreach (var email in parent.Keys.ToList())
        {
            string root = Find(email);
            if (!groups.TryGetValue(root, out var list))
            {
                list = new List<string>();
                groups[root] = list;
            }
            list.Add(email);
        }

        var result = new List<IList<string>>();
        foreach (var (root, emails) in groups)
        {
            emails.Sort(StringComparer.Ordinal); // ordinal, not culture-aware, ordering
            var merged = new List<string> { owner[root] };
            merged.AddRange(emails);
            result.Add(merged);
        }
        return result;
    }
}
