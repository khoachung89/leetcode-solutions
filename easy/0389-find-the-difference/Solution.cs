public class Solution
{
    public char FindTheDifference(string s, string t)
    {
        int x = 0;
        foreach (char c in s) x ^= c;
        foreach (char c in t) x ^= c;
        return (char)x;
    }
}
