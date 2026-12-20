public class Solution
{
    public bool QueryString(string s, int n)
    {
        // Collect every value in 1..n that some substring (starting with '1') spells.
        var found = new HashSet<long>();
        for (int i = 0; i < s.Length; i++)
        {
            if (s[i] == '0') continue; // leading zeros give no new numbers
            long value = 0;
            for (int j = i; j < Math.Min(i + 30, s.Length); j++)
            {
                value = value * 2 + (s[j] - '0');
                if (value > n) break;
                found.Add(value);
            }
        }
        return found.Count == n;
    }
}
