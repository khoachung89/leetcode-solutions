public class Solution
{
    public long CountDistinct(long n)
    {
        // removing zeros maps 1..n onto exactly the zero-free numbers <= n,
        // so count numbers in [1, n] whose digits are all 1..9
        string s = n.ToString();
        int L = s.Length;
        var pow9 = new long[L + 1];
        pow9[0] = 1;
        for (int i = 1; i <= L; i++) pow9[i] = pow9[i - 1] * 9;
        long total = 0;
        for (int d = 1; d < L; d++) total += pow9[d]; // shorter lengths
        for (int i = 0; i < L; i++)
        {
            int c = s[i] - '0';
            if (c == 0) return total; // no zero-free number can match this prefix
            total += (c - 1) * pow9[L - 1 - i];
        }
        return total + 1; // n itself is zero-free
    }
}
