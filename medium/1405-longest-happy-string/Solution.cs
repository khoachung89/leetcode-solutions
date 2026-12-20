using System.Text;

public class Solution
{
    public string LongestDiverseString(int a, int b, int c)
    {
        // Greedy: at each step write the letter with the most copies left, unless the last
        // two letters are already that letter; then fall back to the next one. Stop when
        // no letter can be written.
        int[] left = { a, b, c };
        var sb = new StringBuilder();
        while (true)
        {
            int[] order = { 0, 1, 2 };
            Array.Sort(order, (p, q) => left[q].CompareTo(left[p]));
            bool placed = false;
            foreach (int i in order)
            {
                if (left[i] == 0) break;
                char ch = (char)('a' + i);
                int n = sb.Length;
                if (n >= 2 && sb[n - 1] == ch && sb[n - 2] == ch) continue;
                sb.Append(ch);
                left[i]--;
                placed = true;
                break;
            }
            if (!placed) return sb.ToString();
        }
    }
}
