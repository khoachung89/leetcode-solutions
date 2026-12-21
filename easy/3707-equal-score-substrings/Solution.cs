public class Solution
{
    public bool ScoreBalance(string s)
    {
        int total = 0;
        foreach (char c in s) total += c - 'a' + 1;
        int left = 0;
        for (int i = 0; i + 1 < s.Length; i++) // both parts must be non-empty
        {
            left += s[i] - 'a' + 1;
            if (2 * left == total) return true;
        }
        return false;
    }
}
