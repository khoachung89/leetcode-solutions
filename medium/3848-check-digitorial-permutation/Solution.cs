public class Solution
{
    public bool IsDigitorialPermutation(int n)
    {
        var fact = new long[10];
        fact[0] = 1;
        for (int d = 1; d <= 9; d++) fact[d] = fact[d - 1] * d;
        string digits = n.ToString();
        long total = 0;
        foreach (char c in digits) total += fact[c - '0'];
        // every arrangement has the same factorial sum, so the only candidate is `total`
        static string Key(string str) => new string(str.OrderBy(ch => ch).ToArray());
        return Key(total.ToString()) == Key(digits);
    }
}
