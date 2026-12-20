public class Solution
{
    public IList<string> RemoveSubfolders(string[] folder)
    {
        var sorted = (string[])folder.Clone();
        Array.Sort(sorted, StringComparer.Ordinal);
        var result = new List<string>();
        foreach (var path in sorted)
        {
            // after sorting, a sub-folder comes right after its parent (or another sub-folder of it)
            if (result.Count == 0 || !path.StartsWith(result[^1] + "/", StringComparison.Ordinal))
                result.Add(path);
        }
        return result;
    }
}
