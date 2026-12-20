using System.Text;

public class Solution
{
    public string Reformat(string s)
    {
        // Split into letters and digits. They can alternate only if the counts differ by at
        // most one; the larger group then takes the even positions (it starts and ends).
        var big = new List<char>();
        var small = new List<char>();
        foreach (char ch in s) (char.IsDigit(ch) ? small : big).Add(ch);
        if (Math.Abs(big.Count - small.Count) > 1) return "";
        if (big.Count < small.Count) (big, small) = (small, big);
        var sb = new StringBuilder();
        for (int i = 0; i < big.Count; i++)
        {
            sb.Append(big[i]);
            if (i < small.Count) sb.Append(small[i]);
        }
        return sb.ToString();
    }
}
