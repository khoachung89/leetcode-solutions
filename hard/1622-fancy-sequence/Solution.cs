/// <summary>Every real value is a * stored + b (mod MOD) for one global pair (a, b).</summary>
public class Fancy
{
    private const long MOD = 1_000_000_007;
    private static readonly long[] Inv = BuildInverses(); // inverses of every multiplier 1..100

    private readonly List<long> stored = new List<long>();
    private long a = 1, b = 0;
    private long invA = 1; // inverse of a, kept up to date so Append stays O(1)

    public Fancy() { }

    public void Append(int val)
    {
        // store x with a * x + b == val, i.e. x = (val - b) / a
        stored.Add((val - b + MOD) % MOD * invA % MOD);
    }

    public void AddAll(int inc)
    {
        b = (b + inc) % MOD;
    }

    public void MultAll(int m)
    {
        a = a * m % MOD;
        b = b * m % MOD;
        invA = invA * Inv[m] % MOD;
    }

    public int GetIndex(int idx)
    {
        if (idx >= stored.Count) return -1;
        return (int)((a * stored[idx] + b) % MOD);
    }

    private static long[] BuildInverses()
    {
        var inv = new long[101];
        for (int m = 1; m <= 100; m++) inv[m] = PowMod(m, MOD - 2);
        return inv;
    }

    private static long PowMod(long x, long e)
    {
        long r = 1;
        x %= MOD;
        while (e > 0)
        {
            if ((e & 1) == 1) r = r * x % MOD;
            x = x * x % MOD;
            e >>= 1;
        }
        return r;
    }
}
