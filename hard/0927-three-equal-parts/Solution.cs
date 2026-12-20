public class Solution
{
    public int[] ThreeEqualParts(int[] arr)
    {
        int n = arr.Length;
        int ones = 0;
        foreach (int v in arr) ones += v;
        if (ones % 3 != 0) return new[] { -1, -1 };
        if (ones == 0) return new[] { 0, n - 1 }; // every part is zero
        int k = ones / 3;
        // starts of the three parts' significant bits: the 1st, (k+1)th and (2k+1)th '1'
        var starts = new List<int>();
        int seen = 0;
        for (int i = 0; i < n; i++)
        {
            if (arr[i] == 1)
            {
                if (seen == 0 || seen == k || seen == 2 * k) starts.Add(i);
                seen++;
            }
        }
        int p1 = starts[0], p2 = starts[1], p3 = starts[2];
        // The third part runs to the end, so it fixes the pattern (trailing zeros too).
        while (p3 < n && arr[p1] == arr[p2] && arr[p2] == arr[p3])
        {
            p1++;
            p2++;
            p3++;
        }
        return p3 == n ? new[] { p1 - 1, p2 } : new[] { -1, -1 };
    }
}
