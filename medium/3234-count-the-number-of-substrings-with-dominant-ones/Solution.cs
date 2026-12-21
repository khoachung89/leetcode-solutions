public class Solution
{
    public int NumberOfSubstrings(string s)
    {
        int n = s.Length;
        var zeros = new List<int>();
        for (int i = 0; i < n; i++) if (s[i] == '0') zeros.Add(i);
        int res = 0, idx = 0; // zeros[idx] is the first zero at or after the start i
        for (int i = 0; i < n; i++)
        {
            while (idx < zeros.Count && zeros[idx] < i) idx++;
            // no zeros: every end before the next zero works
            int hi = idx < zeros.Count ? zeros[idx] - 1 : n - 1;
            res += Math.Max(0, hi - i + 1);
            // exactly z zeros: the end lies in [zeros[idx+z-1], next zero - 1]
            for (int z = 1; idx + z - 1 < zeros.Count; z++)
            {
                long need = (long)i + (long)z * z + z - 1; // shortest end with ones >= z * z
                if (need >= n) break;
                int lo = Math.Max(zeros[idx + z - 1], (int)need);
                hi = idx + z < zeros.Count ? zeros[idx + z] - 1 : n - 1;
                res += Math.Max(0, hi - lo + 1);
            }
        }
        return res;
    }
}
