public class Solution
{
    public string SmallestBeautifulString(string s, int k)
    {
        var a = s.ToCharArray();
        int n = a.Length;
        // no palindrome of length 2 or 3 may end at position i
        bool Ok(int i, char c) => (i < 1 || a[i - 1] != c) && (i < 2 || a[i - 2] != c);
        char last = (char)('a' + k - 1);
        for (int i = n - 1; i >= 0; i--)
        {
            for (char c = (char)(a[i] + 1); c <= last; c++)
            {
                if (!Ok(i, c)) continue;
                a[i] = c;
                // refill the tail with the smallest letters that keep it beautiful
                for (int j = i + 1; j < n; j++)
                {
                    for (char d = 'a'; d <= last; d++)
                    {
                        if (Ok(j, d))
                        {
                            a[j] = d;
                            break;
                        }
                    }
                }
                return new string(a);
            }
        }
        return "";
    }
}
