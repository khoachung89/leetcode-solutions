public class Solution
{
    private int[] nums = Array.Empty<int>();
    private int[] mx = Array.Empty<int>(), lz = Array.Empty<int>();
    private int size;
    private readonly Dictionary<int, PriorityQueue<int, int>> minHeap = new(), maxHeap = new();
    private readonly Dictionary<int, int> cnt = new();

    public int[] MaximumCount(int[] nums, int[][] queries)
    {
        this.nums = nums;
        int n = nums.Length;
        int limit = 2;
        foreach (int x in nums) limit = Math.Max(limit, x + 1);
        foreach (var q in queries) limit = Math.Max(limit, q[1] + 1);
        var isPrime = new bool[limit];
        Array.Fill(isPrime, true);
        isPrime[0] = isPrime[1] = false;
        for (int i = 2; (long)i * i < limit; i++)
            if (isPrime[i])
                for (int j = i * i; j < limit; j += i) isPrime[j] = false;

        // Segment tree over split points k = 1..n-1 (stored at index k - 1):
        // value = number of primes that occur both in nums[0..k-1] and in nums[k..].
        size = n - 1;
        mx = new int[4 * size];
        lz = new int[4 * size];

        int distinct = 0;
        for (int i = 0; i < n; i++)
        {
            int x = nums[i];
            if (isPrime[x])
            {
                if (cnt.GetValueOrDefault(x) == 0) distinct++;
                Insert(i, x);
            }
        }
        foreach (int p in cnt.Keys) Contribute(p, 1);

        var ans = new int[queries.Length];
        for (int qi = 0; qi < queries.Length; qi++)
        {
            int i = queries[qi][0], val = queries[qi][1];
            int old = nums[i];
            if (old != val)
            {
                if (isPrime[old])
                {
                    Contribute(old, -1);
                    nums[i] = -1; // position i no longer holds old
                    cnt[old]--;
                    if (cnt[old] > 0) Contribute(old, 1);
                    else distinct--;
                }
                if (isPrime[val])
                {
                    if (cnt.GetValueOrDefault(val) > 0) Contribute(val, -1);
                    else distinct++;
                    nums[i] = val;
                    Insert(i, val);
                    Contribute(val, 1);
                }
                nums[i] = val;
            }
            ans[qi] = distinct + mx[1];
        }
        return ans;
    }

    private void Add(int node, int lo, int hi, int l, int r, int v)
    {
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r)
        {
            mx[node] += v;
            lz[node] += v;
            return;
        }
        int mid = (lo + hi) / 2;
        Add(2 * node, lo, mid, l, r, v);
        Add(2 * node + 1, mid + 1, hi, l, r, v);
        mx[node] = Math.Max(mx[2 * node], mx[2 * node + 1]) + lz[node];
    }

    private int First(int p)
    {
        var h = minHeap[p];
        while (nums[h.Peek()] != p) h.Dequeue();
        return h.Peek();
    }

    private int Last(int p)
    {
        var h = maxHeap[p]; // priority is -index
        while (nums[h.Peek()] != p) h.Dequeue();
        return h.Peek();
    }

    private void Contribute(int p, int v)
    {
        // prime p is on both sides for splits k with first < k <= last
        int f = First(p), l = Last(p);
        if (f < l) Add(1, 0, size - 1, f, l - 1, v);
    }

    private void Insert(int i, int p)
    {
        if (!cnt.ContainsKey(p))
        {
            minHeap[p] = new PriorityQueue<int, int>();
            maxHeap[p] = new PriorityQueue<int, int>();
            cnt[p] = 0;
        }
        minHeap[p].Enqueue(i, i);
        maxHeap[p].Enqueue(i, -i);
        cnt[p]++;
    }
}
