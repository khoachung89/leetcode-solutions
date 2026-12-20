public class Solution
{
    private int[] parent = Array.Empty<int>();
    private int regions;

    public int RegionsBySlashes(string[] grid)
    {
        // Split each cell into 4 triangles: 0 top, 1 right, 2 bottom, 3 left.
        int n = grid.Length;
        parent = new int[4 * n * n];
        for (int i = 0; i < parent.Length; i++) parent[i] = i;
        regions = 4 * n * n;

        for (int r = 0; r < n; r++)
        {
            for (int c = 0; c < n; c++)
            {
                int b = 4 * (r * n + c);
                char ch = grid[r][c];
                if (ch == ' ')
                {
                    Union(b, b + 1);
                    Union(b + 1, b + 2);
                    Union(b + 2, b + 3);
                }
                else if (ch == '/')
                {
                    Union(b, b + 3); // top joins left
                    Union(b + 1, b + 2); // right joins bottom
                }
                else
                {
                    Union(b, b + 1); // top joins right
                    Union(b + 2, b + 3); // bottom joins left
                }
                if (c + 1 < n) Union(b + 1, b + 4 + 3); // right meets next cell's left
                if (r + 1 < n) Union(b + 2, b + 4 * n); // bottom meets lower cell's top
            }
        }
        return regions;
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

    private void Union(int a, int b)
    {
        int ra = Find(a), rb = Find(b);
        if (ra != rb)
        {
            parent[ra] = rb;
            regions--;
        }
    }
}
