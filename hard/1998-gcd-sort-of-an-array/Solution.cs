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

    public bool GcdSort(int[] nums)
    {
        int limit = nums.Max();
        // smallest prime factor sieve
        var spf = new int[limit + 1];
        for (int i = 0; i <= limit; i++) spf[i] = i;
        for (int i = 2; (long)i * i <= limit; i++)
        {
            if (spf[i] != i) continue;
            for (int j = i * i; j <= limit; j += i)
                if (spf[j] == j) spf[j] = i;
        }

        // union-find over values; each number joins the sets of its prime factors
        parent = new int[limit + 1];
        for (int i = 0; i <= limit; i++) parent[i] = i;
        foreach (int x in nums)
        {
            int v = x;
            while (v > 1)
            {
                int p = spf[v];
                parent[Find(p)] = Find(x);
                while (v % p == 0) v /= p;
            }
        }

        // every value must be able to reach the slot it occupies in sorted order
        var sorted = (int[])nums.Clone();
        Array.Sort(sorted);
        for (int i = 0; i < nums.Length; i++)
            if (nums[i] != sorted[i] && Find(nums[i]) != Find(sorted[i])) return false;
        return true;
    }
}
