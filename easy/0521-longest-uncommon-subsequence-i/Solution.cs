public class Solution
{
    public int FindLUSlength(string a, string b)
    {
        // Equal strings share every subsequence; otherwise the longer string
        // (either one if lengths tie) is not a subsequence of the other.
        return a == b ? -1 : Math.Max(a.Length, b.Length);
    }
}
