using System.Text;

public class Solution
{
    public string GetPermutation(int n, int k)
    {
        var digits = new List<char>();
        for (int d = 1; d <= n; d++) digits.Add((char)('0' + d));
        var fact = new int[n]; // fact[i] = i! (9! fits easily in an int)
        fact[0] = 1;
        for (int i = 1; i < n; i++) fact[i] = fact[i - 1] * i;
        k -= 1; // switch to a 0-based rank
        var result = new StringBuilder(n);
        for (int pos = n - 1; pos >= 0; pos--)
        {
            // Each choice of the leading digit covers pos! permutations of the rest.
            int index = k / fact[pos];
            k %= fact[pos];
            result.Append(digits[index]);
            digits.RemoveAt(index);
        }
        return result.ToString();
    }
}
