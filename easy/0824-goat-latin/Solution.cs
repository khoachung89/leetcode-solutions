using System.Text;

public class Solution
{
    public string ToGoatLatin(string sentence)
    {
        const string vowels = "aeiouAEIOU";
        var sb = new StringBuilder();
        var words = sentence.Split(' ');
        for (int i = 0; i < words.Length; i++)
        {
            string word = words[i];
            if (vowels.IndexOf(word[0]) < 0) word = word.Substring(1) + word[0]; // move the consonant
            if (i > 0) sb.Append(' ');
            sb.Append(word).Append("ma").Append('a', i + 1); // word i (1-based) gets i a's
        }
        return sb.ToString();
    }
}
