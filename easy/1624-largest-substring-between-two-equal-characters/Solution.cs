public class Solution
{
    public int MaxLengthBetweenEqualCharacters(string s)
    {
        var first = new int[26]; // letter -> index of its first occurrence
        Array.Fill(first, -1);
        int best = -1;
        for (int i = 0; i < s.Length; i++)
        {
            int c = s[i] - 'a';
            if (first[c] >= 0) best = Math.Max(best, i - first[c] - 1);
            else first[c] = i;
        }
        return best;
    }
}
