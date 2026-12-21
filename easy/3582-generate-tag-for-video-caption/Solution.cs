using System.Text;

public class Solution
{
    public string GenerateTag(string caption)
    {
        var words = caption.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        var sb = new StringBuilder("#");
        for (int i = 0; i < words.Length; i++)
        {
            var w = new string(words[i].Where(ch => (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')).ToArray()).ToLowerInvariant();
            if (i > 0 && w.Length > 0) w = char.ToUpperInvariant(w[0]) + w.Substring(1);
            sb.Append(w);
        }
        var tag = sb.ToString();
        return tag.Length > 100 ? tag.Substring(0, 100) : tag;
    }
}
