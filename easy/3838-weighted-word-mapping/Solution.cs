using System.Text;

public class Solution
{
    public string MapWordWeights(string[] words, int[] weights)
    {
        var sb = new StringBuilder();
        foreach (var w in words)
        {
            int total = 0;
            foreach (char c in w) total += weights[c - 'a'];
            sb.Append((char)('z' - total % 26));
        }
        return sb.ToString();
    }
}
