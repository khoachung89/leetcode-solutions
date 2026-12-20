public class Solution
{
    public IList<IList<int>> Combine(int n, int k)
    {
        var result = new List<IList<int>>();
        var path = new List<int>();
        Backtrack(1, n, k, path, result);
        return result;
    }

    private static void Backtrack(int start, int n, int k, List<int> path, List<IList<int>> result)
    {
        if (path.Count == k)
        {
            result.Add(new List<int>(path));
            return;
        }
        // leave enough numbers after i to fill the remaining slots
        int last = n - (k - path.Count) + 1;
        for (int i = start; i <= last; i++)
        {
            path.Add(i);
            Backtrack(i + 1, n, k, path, result);
            path.RemoveAt(path.Count - 1);
        }
    }
}
