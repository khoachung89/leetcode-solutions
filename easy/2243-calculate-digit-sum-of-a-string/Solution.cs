using System.Text;

public class Solution
{
    public string DigitSum(string s, int k)
    {
        while (s.Length > k)
        {
            var next = new StringBuilder();
            for (int i = 0; i < s.Length; i += k)
            {
                int sum = 0;
                for (int j = i; j < Math.Min(i + k, s.Length); j++) sum += s[j] - '0';
                next.Append(sum);
            }
            s = next.ToString();
        }
        return s;
    }
}
