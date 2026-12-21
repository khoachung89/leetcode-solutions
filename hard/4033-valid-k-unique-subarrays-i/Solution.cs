public class Solution
{
    // murmur3 finalizer on 32 bits: a fixed pseudo-random label for each value
    private static uint Mix(uint x, uint seed)
    {
        uint z = x * 0x9E3779B1u + seed;
        z = (z ^ (z >> 16)) * 0x85EBCA6Bu;
        z = (z ^ (z >> 13)) * 0xC2B2AE35u;
        return z ^ (z >> 16);
    }

    public bool[] ValidSubarrays(int[] nums, int k, int[][] queries)
    {
        int n = nums.Length;
        // prefix XOR of 64-bit labels: a range has only even counts iff the two prefixes match
        var pref = new ulong[n + 1];
        for (int i = 0; i < n; i++)
        {
            uint x = (uint)nums[i];
            pref[i + 1] = pref[i] ^ (((ulong)Mix(x, 0x1234567u) << 32) | Mix(x, 0x7654321u));
        }

        // offline distinct count: sweep right ends, a 1 only at each value's last occurrence
        var tree = new int[n + 1];
        void Add(int i, int v) { for (i++; i <= n; i += i & -i) tree[i] += v; }
        int Prefix(int i) { int s = 0; for (; i > 0; i -= i & -i) s += tree[i]; return s; }

        var order = Enumerable.Range(0, queries.Length).OrderBy(q => queries[q][1]).ToArray();
        var last = new Dictionary<int, int>();
        var ans = new bool[queries.Length];
        int r = -1;
        foreach (int q in order)
        {
            int lo = queries[q][0], hi = queries[q][1];
            while (r < hi)
            {
                r++;
                int x = nums[r];
                if (last.TryGetValue(x, out int prev)) Add(prev, -1);
                last[x] = r;
                Add(r, 1);
            }
            if (pref[lo] == pref[hi + 1]) ans[q] = Prefix(hi + 1) - Prefix(lo) == k;
        }
        return ans;
    }
}
