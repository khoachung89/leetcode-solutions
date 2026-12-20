using System.Text;

public class Solution
{
    public IList<string> PrintVertically(string s)
    {
        var words = s.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        int height = words.Max(w => w.Length);
        var result = new List<string>();
        for (int i = 0; i < height; i++)
        {
            // Column i: the i-th letter of every word, a space where a word is too short.
            var row = new StringBuilder();
            foreach (var w in words) row.Append(i < w.Length ? w[i] : ' ');
            result.Add(row.ToString().TrimEnd(' ')); // no trailing spaces allowed
        }
        return result;
    }
}
