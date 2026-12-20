public class Solution
{
    public int MinOperations(string s)
    {
        int diff = 0; // mismatches against the pattern "0101..."
        for (int i = 0; i < s.Length; i++)
            if (s[i] - '0' != i % 2) diff++;
        return Math.Min(diff, s.Length - diff);
    }
}
