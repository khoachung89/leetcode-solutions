public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public bool CanTraverseAllPairs(int[] nums)
    {
        int n = nums.Length;
        if (n == 1) return true;
        if (nums.Contains(1)) return false; // 1 shares no factor with anything
        int limit = nums.Max();
        var spf = new int[limit + 1]; // smallest prime factor
        for (int i = 0; i <= limit; i++) spf[i] = i;
        for (int i = 2; (long)i * i <= limit; i++)
        {
            if (spf[i] != i) continue;
            for (int j = i * i; j <= limit; j += i) if (spf[j] == j) spf[j] = i;
        }
        // nodes 0..n-1 are indices, n + p is the prime p
        parent = new int[n + limit + 1];
        for (int i = 0; i < parent.Length; i++) parent[i] = i;
        for (int idx = 0; idx < n; idx++)
        {
            int x = nums[idx];
            while (x > 1)
            {
                int p = spf[x];
                int a = Find(idx), b = Find(n + p);
                if (a != b) parent[b] = a;
                while (x % p == 0) x /= p;
            }
        }
        int root = Find(0);
        for (int i = 1; i < n; i++) if (Find(i) != root) return false;
        return true;
    }
}
