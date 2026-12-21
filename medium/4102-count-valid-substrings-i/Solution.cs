public class Solution
{
    public long CountValidSubstrings(string s)
    {
        int last = -1; // start of the latest "abc" that ends at or before r
        long total = 0;
        for (int r = 0; r < s.Length; r++)
        {
            if (r >= 2 && s[r - 2] == 'a' && s[r - 1] == 'b' && s[r] == 'c') last = r - 2;
            total += r - last; // valid starts are last+1 .. r
        }
        return total;
    }
}
