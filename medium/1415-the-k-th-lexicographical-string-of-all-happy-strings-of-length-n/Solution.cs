using System.Text;

public class Solution
{
    public string GetHappyString(int n, int k)
    {
        int block = 1 << (n - 1); // happy strings that share a fixed first letter
        if (k > 3 * block) return "";
        k -= 1; // 0-based rank
        var sb = new StringBuilder();
        sb.Append("abc"[k / block]);
        k %= block;
        for (int i = 1; i < n; i++)
        {
            block >>= 1;
            char prev = sb[sb.Length - 1];
            var options = "abc".Where(c => c != prev).ToArray();
            sb.Append(options[k / block]);
            k %= block;
        }
        return sb.ToString();
    }
}
