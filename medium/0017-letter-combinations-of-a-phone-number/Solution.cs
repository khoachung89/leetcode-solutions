using System.Text;

public class Solution
{
    private static readonly string[] Keys =
        { "", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz" };

    public IList<string> LetterCombinations(string digits)
    {
        var result = new List<string>();
        if (digits.Length == 0) return result;
        Backtrack(digits, 0, new StringBuilder(), result);
        return result;
    }

    private static void Backtrack(string digits, int i, StringBuilder path, List<string> result)
    {
        if (i == digits.Length)
        {
            result.Add(path.ToString());
            return;
        }
        foreach (char ch in Keys[digits[i] - '0'])
        {
            path.Append(ch); // choose
            Backtrack(digits, i + 1, path, result); // explore
            path.Length--; // undo
        }
    }
}
