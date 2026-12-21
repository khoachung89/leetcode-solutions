public class Solution
{
    public int CountComponents(int[] nums, int threshold)
    {
        var parent = new int[threshold + 1];
        for (int i = 0; i <= threshold; i++) parent[i] = i;

        int Find(int x)
        {
            while (parent[x] != x)
            {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        }

        int big = 0;
        foreach (int x in nums)
        {
            if (x > threshold)
            {
                big++; // lcm with anything is at least x, so it stays alone
                continue;
            }
            int rx = Find(x);
            for (long mult = 2L * x; mult <= threshold; mult += x)
            {
                int rm = Find((int)mult);
                if (rm != rx) parent[rm] = rx;
            }
        }
        var roots = new HashSet<int>();
        foreach (int x in nums)
            if (x <= threshold) roots.Add(Find(x));
        return big + roots.Count;
    }
}
