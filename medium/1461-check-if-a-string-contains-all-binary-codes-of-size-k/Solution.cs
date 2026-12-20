public class Solution
{
    public bool HasAllCodes(string s, int k)
    {
        int need = 1 << k;
        if (s.Length - k + 1 < need) return false; // not enough windows to cover every code
        var seen = new bool[need];
        int mask = need - 1, code = 0, found = 0;
        for (int i = 0; i < s.Length; i++)
        {
            // Rolling hash: shift in the new bit, drop the bit that left the window.
            code = ((code << 1) | (s[i] - '0')) & mask;
            if (i >= k - 1 && !seen[code])
            {
                seen[code] = true;
                if (++found == need) return true;
            }
        }
        return false;
    }
}
