public class Solution
{
    public string StrWithout3a3b(int a, int b)
    {
        // Write the letter with more copies left, unless the last two letters already are that
        // letter; then write the other one. Spending the larger pile first keeps both runs short.
        var sb = new System.Text.StringBuilder();
        while (a > 0 || b > 0)
        {
            int n = sb.Length;
            bool writeA = n >= 2 && sb[n - 1] == sb[n - 2] ? sb[n - 1] == 'b' : a >= b;
            if (writeA) { sb.Append('a'); a--; }
            else { sb.Append('b'); b--; }
        }
        return sb.ToString();
    }
}
