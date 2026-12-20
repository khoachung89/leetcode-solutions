using System.Text;

public class Solution
{
    public string CountAndSay(int n)
    {
        string s = "1";
        for (int step = 1; step < n; step++)
        {
            var sb = new StringBuilder();
            for (int i = 0; i < s.Length;)
            {
                // extend j over the run of equal digits starting at i
                int j = i;
                while (j < s.Length && s[j] == s[i]) j++;
                sb.Append(j - i).Append(s[i]);
                i = j;
            }
            s = sb.ToString();
        }
        return s;
    }
}
