public class Solution
{
    public long CountSubstrings(string s, char c)
    {
        long m = 0;
        foreach (char ch in s) if (ch == c) m++;
        // choose a start and an end among the m positions (possibly the same one)
        return m * (m + 1) / 2;
    }
}
