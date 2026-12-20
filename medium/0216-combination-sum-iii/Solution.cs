public class Solution
{
    private readonly List<IList<int>> result = new();
    private readonly List<int> path = new();
    private int k;

    public IList<IList<int>> CombinationSum3(int k, int n)
    {
        this.k = k;
        result.Clear();
        path.Clear();
        Backtrack(1, n);
        return new List<IList<int>>(result);
    }

    private void Backtrack(int start, int remaining)
    {
        if (path.Count == k)
        {
            if (remaining == 0) result.Add(new List<int>(path));
            return;
        }
        for (int d = start; d <= 9; d++)
        {
            if (d > remaining) break; // digits only grow from here, so the sum is already too big
            path.Add(d);
            Backtrack(d + 1, remaining - d);
            path.RemoveAt(path.Count - 1);
        }
    }
}
