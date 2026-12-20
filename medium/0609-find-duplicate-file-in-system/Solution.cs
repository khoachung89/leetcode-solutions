public class Solution
{
    public IList<IList<string>> FindDuplicate(string[] paths)
    {
        var byContent = new Dictionary<string, List<string>>(); // content -> full paths
        var order = new List<string>(); // contents in first-seen order
        foreach (var entry in paths)
        {
            var parts = entry.Split(' ');
            var dir = parts[0];
            for (int i = 1; i < parts.Length; i++)
            {
                var f = parts[i];
                int openAt = f.IndexOf('(');
                var name = f.Substring(0, openAt);
                var content = f.Substring(openAt + 1, f.Length - openAt - 2);
                if (!byContent.TryGetValue(content, out var group))
                {
                    group = new List<string>();
                    byContent[content] = group;
                    order.Add(content);
                }
                group.Add(dir + "/" + name);
            }
        }
        var result = new List<IList<string>>();
        foreach (var c in order)
            if (byContent[c].Count > 1) result.Add(byContent[c]);
        return result;
    }
}
