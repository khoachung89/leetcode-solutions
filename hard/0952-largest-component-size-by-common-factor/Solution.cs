public class Solution
{
    private int[] parent = Array.Empty<int>();

    private int Find(int x)
    {
        while (parent[x] != x)
        {
            parent[x] = parent[parent[x]]; // path halving
            x = parent[x];
        }
        return x;
    }

    private void Union(int a, int b)
    {
        int ra = Find(a), rb = Find(b);
        if (ra != rb) parent[ra] = rb;
    }

    public int LargestComponentSize(int[] nums)
    {
        // Union-find over the values 0..max: each number is joined with each of
        // its prime factors, so numbers sharing a prime end up in one set.
        int size = nums.Max() + 1;
        parent = new int[size];
        for (int i = 0; i < size; i++) parent[i] = i;
        foreach (int x in nums)
        {
            int n = x;
            for (int p = 2; p * p <= n; p++) // trial division up to sqrt
            {
                if (n % p == 0)
                {
                    Union(x, p);
                    while (n % p == 0) n /= p;
                }
            }
            if (n > 1) Union(x, n); // a prime factor larger than sqrt(x) is left over
        }
        var count = new Dictionary<int, int>();
        int best = 0;
        foreach (int x in nums)
        {
            int r = Find(x);
            count[r] = count.GetValueOrDefault(r) + 1;
            best = Math.Max(best, count[r]);
        }
        return best;
    }
}
