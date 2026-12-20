public class Solution
{
    private readonly Dictionary<int, int> parent = new Dictionary<int, int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }

    public int RemoveStones(int[][] stones)
    {
        // Union-find over "line" nodes: row r is r, column c is ~c (a negative key),
        // so rows and columns never collide. Each stone joins its row and column.
        parent.Clear();
        int components = 0;
        foreach (var s in stones)
        {
            int r = s[0], c = ~s[1];
            foreach (int key in new[] { r, c })
            {
                if (!parent.ContainsKey(key))
                {
                    parent[key] = key;
                    components++;
                }
            }
            int a = Find(r), b = Find(c);
            if (a != b)
            {
                parent[a] = b;
                components--;
            }
        }
        // Each connected group of k stones can be reduced to a single stone.
        return stones.Length - components;
    }
}
