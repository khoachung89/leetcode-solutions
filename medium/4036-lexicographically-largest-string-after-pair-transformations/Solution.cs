using System.Text;

public class Solution
{
    public IList<string> LargestString(int[] nums)
    {
        const int Z = 1 << 25; // 'z' needs 2^25 'a's and can grow no further
        var ans = new List<string>();
        foreach (int value in nums)
        {
            var sb = new StringBuilder(new string('z', value / Z));
            int x = value % Z;
            for (int b = 24; b >= 0; b--)
            {
                if (((x >> b) & 1) == 1) sb.Append((char)('a' + b)); // binary digits, biggest letter first
            }
            ans.Add(sb.ToString());
        }
        return ans;
    }
}
