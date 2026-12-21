public class Solution
{
    public char ProcessStr(string s, long k)
    {
        int n = s.Length;
        // length of the result after each step (never built explicitly)
        var lens = new long[n + 1];
        long cur = 0;
        for (int i = 0; i < n; i++)
        {
            char ch = s[i];
            if (ch == '*') cur = Math.Max(cur - 1, 0);
            else if (ch == '#') cur *= 2;
            else if (ch != '%') cur += 1;
            lens[i + 1] = cur;
        }
        if (k >= cur) return '.';

        // walk backwards, translating position k into the position it came from
        for (int i = n - 1; i >= 0; i--)
        {
            char ch = s[i];
            long before = lens[i];
            if (ch == '#')
            {
                if (k >= before) k -= before; // it sits in the copy
            }
            else if (ch == '%')
            {
                k = before - 1 - k;
            }
            else if (ch != '*')
            {
                if (k == before) return ch; // this letter was appended exactly at position k
            }
        }
        return '.';
    }
}
