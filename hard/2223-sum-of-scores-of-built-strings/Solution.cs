public class Solution
{
    public long SumScores(string s)
    {
        int n = s.Length;
        var z = new int[n]; // z[i] = longest common prefix of s and s[i..]
        int left = 0, right = 0; // [left, right) is the rightmost known match of a prefix
        long total = n; // the whole string matches itself
        for (int i = 1; i < n; i++)
        {
            if (i < right) z[i] = Math.Min(right - i, z[i - left]); // reuse the mirrored value
            while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
            if (i + z[i] > right)
            {
                left = i;
                right = i + z[i];
            }
            total += z[i];
        }
        return total;
    }
}
