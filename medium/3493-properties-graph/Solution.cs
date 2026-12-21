public class Solution
{
    public int NumberOfComponents(int[][] properties, int k)
    {
        int n = properties.Length;
        var sets = properties.Select(p => new HashSet<int>(p)).ToArray();
        var parent = Enumerable.Range(0, n).ToArray();

        int Find(int x)
        {
            while (parent[x] != x)
            {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        }

        int components = n;
        for (int i = 0; i < n; i++)
        {
            for (int j = i + 1; j < n; j++)
            {
                // an edge exists when the two rows share at least k distinct values
                int common = 0;
                foreach (int v in sets[i]) if (sets[j].Contains(v)) common++;
                if (common >= k)
                {
                    int a = Find(i), b = Find(j);
                    if (a != b)
                    {
                        parent[a] = b;
                        components--;
                    }
                }
            }
        }
        return components;
    }
}
