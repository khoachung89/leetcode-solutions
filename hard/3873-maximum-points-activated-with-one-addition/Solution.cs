public class Solution
{
    private List<int> parent = new List<int>();

    public int MaxActivated(int[][] points)
    {
        // one union-find node per distinct x (a column) and per distinct y (a row)
        var xs = new Dictionary<int, int>();
        var ys = new Dictionary<int, int>();
        parent = new List<int>();
        foreach (var p in points)
        {
            int a = Find(Node(xs, p[0]));
            int b = Find(Node(ys, p[1]));
            if (a != b) parent[a] = b;
        }
        var size = new Dictionary<int, int>();
        foreach (var p in points)
        {
            int root = Find(xs[p[0]]);
            size[root] = size.GetValueOrDefault(root) + 1;
        }
        // the new point lights the component of its column and the component of its row
        var top = size.Values.OrderByDescending(v => v).Take(2).ToList();
        return top.Sum() + 1;
    }

    private int Node(Dictionary<int, int> map, int key)
    {
        if (!map.TryGetValue(key, out int id))
        {
            id = parent.Count;
            parent.Add(id);
            map[key] = id;
        }
        return id;
    }

    private int Find(int a)
    {
        while (parent[a] != a)
        {
            parent[a] = parent[parent[a]];
            a = parent[a];
        }
        return a;
    }
}
