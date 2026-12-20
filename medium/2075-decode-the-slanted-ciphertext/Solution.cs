using System.Text;

public class Solution
{
    public string DecodeCiphertext(string encodedText, int rows)
    {
        int cols = encodedText.Length / rows;
        var sb = new StringBuilder(encodedText.Length);
        // Every original character sits on a diagonal that starts in row 0.
        for (int start = 0; start < cols; start++)
        {
            for (int r = 0, c = start; r < rows && c < cols; r++, c++)
                sb.Append(encodedText[r * cols + c]);
        }
        return sb.ToString().TrimEnd(' ');
    }
}
