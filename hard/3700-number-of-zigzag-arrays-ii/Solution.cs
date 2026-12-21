public class Solution
{
    const long MOD = 1_000_000_007;

    static long[,] MulMat(long[,] a, long[,] b, int m)
    {
        var c = new long[m, m];
        for (int i = 0; i < m; i++)
            for (int k = 0; k < m; k++)
            {
                long aik = a[i, k];
                if (aik == 0) continue;
                for (int j = 0; j < m; j++) c[i, j] = (c[i, j] + aik * b[k, j]) % MOD;
            }
        return c;
    }

    static long[] MulVec(long[,] a, long[] vec, int m)
    {
        var outv = new long[m];
        for (int i = 0; i < m; i++)
        {
            long s = 0;
            for (int j = 0; j < m; j++) s = (s + a[i, j] * vec[j]) % MOD;
            outv[i] = s;
        }
        return outv;
    }

    public int ZigZagArrays(int n, int l, int r)
    {
        int m = r - l + 1;
        // One step of the up-only recurrence (see part I): M[v][w] = 1 when v + w >= m.
        var mat = new long[m, m];
        for (int v = 0; v < m; v++)
            for (int w = 0; w < m; w++) mat[v, w] = v + w >= m ? 1 : 0;
        var vec = new long[m];
        for (int v = 0; v < m; v++) vec[v] = v; // length 2
        long e = n - 2;
        while (e > 0)
        {
            if ((e & 1) == 1) vec = MulVec(mat, vec, m);
            e >>= 1;
            if (e > 0) mat = MulMat(mat, mat, m);
        }
        long total = 0;
        foreach (long x in vec) total = (total + x) % MOD;
        return (int)(2 * total % MOD);
    }
}
