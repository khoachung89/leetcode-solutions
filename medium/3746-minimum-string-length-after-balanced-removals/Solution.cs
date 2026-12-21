public class Solution
{
    public int MinLengthAfterRemovals(string s)
    {
        // every removal deletes as many 'a' as 'b', and while both letters remain
        // some adjacent "ab" or "ba" can always be removed
        int a = 0;
        foreach (char ch in s) if (ch == 'a') a++;
        return Math.Abs(a - (s.Length - a));
    }
}
