public class Solution
{
    public int MinimumLength(string s)
    {
        int l = 0, r = s.Length - 1;
        // a move needs two different positions with the same character at both ends
        while (l < r && s[l] == s[r])
        {
            char c = s[l];
            while (l <= r && s[l] == c) l++;
            while (l <= r && s[r] == c) r--;
        }
        return r - l + 1;
    }
}
