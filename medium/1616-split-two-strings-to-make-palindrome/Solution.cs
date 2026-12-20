public class Solution
{
    public bool CheckPalindromeFormation(string a, string b)
    {
        return Works(a, b) || Works(b, a);
    }

    private static bool Works(string x, string y)
    {
        // Try x's prefix + y's suffix: match x from the left against y from the right.
        int i = 0, j = x.Length - 1;
        while (i < j && x[i] == y[j])
        {
            i++;
            j--;
        }
        // The unmatched middle x[i..j] or y[i..j] must itself be a palindrome.
        return IsPal(x, i, j) || IsPal(y, i, j);
    }

    private static bool IsPal(string s, int i, int j)
    {
        while (i < j && s[i] == s[j])
        {
            i++;
            j--;
        }
        return i >= j;
    }
}
