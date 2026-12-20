public class Solution
{
    public string DecodeAtIndex(string s, int k)
    {
        // Forward pass: length of the decoded prefix, stopping once it reaches k
        // (long: it can still reach 9 * k).
        long size = 0;
        int end = 0;
        for (; end < s.Length; end++)
        {
            char c = s[end];
            size = char.IsDigit(c) ? size * (c - '0') : size + 1;
            if (size >= k) break;
        }
        // Backward pass: undo each step, folding k into the shorter prefix.
        long kk = k;
        for (int i = end; i >= 0; i--)
        {
            char c = s[i];
            kk %= size;
            if (kk == 0 && char.IsLetter(c)) return c.ToString(); // last letter of the current prefix
            if (char.IsDigit(c)) size /= c - '0';
            else size -= 1;
        }
        return "";
    }
}
