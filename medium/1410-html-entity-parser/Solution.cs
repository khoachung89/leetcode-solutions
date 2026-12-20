using System.Text;

public class Solution
{
    private static readonly (string Entity, char Ch)[] Entities =
    {
        ("&quot;", '"'),
        ("&apos;", '\''),
        ("&amp;", '&'),
        ("&gt;", '>'),
        ("&lt;", '<'),
        ("&frasl;", '/'),
    };

    public string EntityParser(string text)
    {
        var sb = new StringBuilder(text.Length);
        int i = 0;
        while (i < text.Length)
        {
            if (text[i] == '&')
            {
                bool matched = false;
                foreach (var (entity, ch) in Entities)
                {
                    if (i + entity.Length <= text.Length
                        && string.CompareOrdinal(text, i, entity, 0, entity.Length) == 0)
                    {
                        sb.Append(ch);
                        i += entity.Length;
                        matched = true;
                        break;
                    }
                }
                if (!matched)
                {
                    sb.Append('&');
                    i++;
                }
            }
            else
            {
                sb.Append(text[i]);
                i++;
            }
        }
        return sb.ToString();
    }
}
