public class MKAverage
{
    private const int MAXV = 100_000; // values are 1..1e5
    private readonly int m, k;
    // The last m values as a ring buffer.
    private readonly int[] ring;
    private long added;
    // Two Fenwick trees indexed by value: how many window elements have each value, and their sum.
    private readonly int[] cnt = new int[MAXV + 1];
    private readonly long[] tot = new long[MAXV + 1];
    private readonly int log;

    public MKAverage(int m, int k)
    {
        this.m = m;
        this.k = k;
        ring = new int[m];
        log = 1;
        while (log * 2 <= MAXV) log *= 2;
    }

    private void Update(int v, int c)
    {
        for (int i = v; i <= MAXV; i += i & -i)
        {
            cnt[i] += c;
            tot[i] += (long)c * v;
        }
    }

    // Sum of the t smallest window elements: walk down the Fenwick tree to the
    // largest value prefix holding fewer than t elements, then add copies of the next value.
    private long SmallestSum(int t)
    {
        int pos = 0;
        long total = 0;
        for (int step = log; step > 0; step >>= 1)
        {
            int nxt = pos + step;
            if (nxt <= MAXV && cnt[nxt] < t)
            {
                pos = nxt;
                t -= cnt[nxt];
                total += tot[nxt];
            }
        }
        return total + (long)t * (pos + 1);
    }

    public void AddElement(int num)
    {
        int slot = (int)(added % m);
        if (added >= m) Update(ring[slot], -1);
        ring[slot] = num;
        Update(num, 1);
        added++;
    }

    public int CalculateMKAverage()
    {
        if (added < m) return -1;
        long middle = SmallestSum(m - k) - SmallestSum(k);
        return (int)(middle / (m - 2 * k));
    }
}
