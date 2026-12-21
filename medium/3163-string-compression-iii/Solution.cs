using System.Text;

public class Solution
{
    public string CompressedString(string word)
    {
        var sb = new StringBuilder();
        int n = word.Length, i = 0;
        while (i < n)
        {
            int j = i;
            while (j < n && j - i < 9 && word[j] == word[i]) j++;
            sb.Append(j - i).Append(word[i]);
            i = j;
        }
        return sb.ToString();
    }
}
