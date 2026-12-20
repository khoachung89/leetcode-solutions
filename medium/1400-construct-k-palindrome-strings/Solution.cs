public class Solution
{
    public bool CanConstruct(string s, int k)
    {
        if (k > s.Length) return false; // every palindrome needs at least one letter
        var counts = new int[26];
        foreach (char ch in s) counts[ch - 'a']++;
        int odd = 0;
        foreach (int c in counts) odd += c & 1;
        // Each palindrome can hold at most one letter with an odd count (its centre).
        return odd <= k;
    }
}
