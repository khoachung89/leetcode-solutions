using System.Text;

public class Solution
{
    public IList<string> FullJustify(string[] words, int maxWidth)
    {
        var lines = new List<string>();
        int n = words.Length, i = 0;
        while (i < n)
        {
            // Greedily take words [i, j) while they fit with one space between each.
            int j = i + 1, width = words[i].Length;
            while (j < n && width + 1 + words[j].Length <= maxWidth)
            {
                width += 1 + words[j].Length;
                j++;
            }
            int gaps = j - i - 1;
            var sb = new StringBuilder();
            if (j == n || gaps == 0)
            {
                // Last line or a single word: left-justify, pad on the right.
                sb.Append(string.Join(" ", words, i, j - i));
                sb.Append(' ', maxWidth - sb.Length);
            }
            else
            {
                int letters = width - gaps; // characters without the single spaces
                int spaces = maxWidth - letters;
                int baseGap = spaces / gaps, extra = spaces % gaps; // the first `extra` gaps get one more
                for (int k = i; k < j - 1; k++)
                {
                    sb.Append(words[k]);
                    sb.Append(' ', baseGap + (k - i < extra ? 1 : 0));
                }
                sb.Append(words[j - 1]);
            }
            lines.Add(sb.ToString());
            i = j;
        }
        return lines;
    }
}
