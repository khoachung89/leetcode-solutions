public class Solution
{
    public bool DoesAliceWin(string s)
    {
        // with v vowels: v odd -> Alice takes all; v even > 0 -> she leaves exactly one
        return s.IndexOfAny(new[] { 'a', 'e', 'i', 'o', 'u' }) >= 0;
    }
}
