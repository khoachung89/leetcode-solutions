public class Solution
{
    public int LongestMirrorSubsequence(int[] nums)
    {
        int n = nums.Length;
        int half = n / 2;
        int off = 20 * half; // sums of up to `half` values lie in [-off, off]
        int size = 2 * off + 1;
        int layer = (half + 1) * size;

        // t[(i * (half + 1) + m) * size + s + off]: can we pick m of the first i values with sum s?
        bool[] Table(int[] values)
        {
            var t = new bool[(values.Length + 1) * layer];
            t[off] = true;
            for (int i = 0; i < values.Length; i++)
            {
                int v = values[i];
                int cur = i * layer, nxt = (i + 1) * layer;
                Array.Copy(t, cur, t, nxt, layer);
                for (int m = 1; m <= half; m++)
                {
                    int src = cur + (m - 1) * size, dst = nxt + m * size;
                    for (int s = 0; s < size; s++)
                        if (t[src + s] && s + v >= 0 && s + v < size) t[dst + s + v] = true;
                }
            }
            return t;
        }

        var pre = Table(nums);
        var reversed = (int[])nums.Clone();
        Array.Reverse(reversed);
        var rev = Table(reversed); // rev layer j: picks from the last j values

        int Match(int i, int j)
        {
            for (int m = half; m > 0; m--)
            {
                int a = i * layer + m * size, b = j * layer + m * size;
                for (int s = 0; s < size; s++) if (pre[a + s] && rev[b + s]) return m;
            }
            return 0;
        }

        int best = 1;
        for (int b = 1; b < n; b++) best = Math.Max(best, 2 * Match(b, n - b)); // even length
        for (int c = 0; c < n; c++) best = Math.Max(best, 2 * Match(c, n - 1 - c) + 1); // odd length
        return best;
    }
}
