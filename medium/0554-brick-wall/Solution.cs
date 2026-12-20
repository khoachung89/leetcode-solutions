public class Solution
{
    public int LeastBricks(IList<IList<int>> wall)
    {
        var edges = new Dictionary<int, int>(); // distance from the left side -> rows with a brick edge there
        int best = 0;
        foreach (var row in wall)
        {
            int pos = 0;
            for (int i = 0; i < row.Count - 1; i++) // the right border of the wall does not count
            {
                pos += row[i];
                edges.TryGetValue(pos, out int count);
                edges[pos] = ++count;
                if (count > best) best = count;
            }
        }
        return wall.Count - best;
    }
}
