public class Solution
{
    public int FindTheLongestSubstring(string s)
    {
        // first[mask] = earliest prefix length whose vowel parities equal mask.
        var first = new int[32];
        Array.Fill(first, -1);
        first[0] = 0;
        int mask = 0, best = 0;
        for (int i = 1; i <= s.Length; i++)
        {
            mask ^= s[i - 1] switch { 'a' => 1, 'e' => 2, 'i' => 4, 'o' => 8, 'u' => 16, _ => 0 };
            if (first[mask] == -1) first[mask] = i;
            // Same parity at both ends: every vowel occurs an even number of times between them.
            else best = Math.Max(best, i - first[mask]);
        }
        return best;
    }
}
