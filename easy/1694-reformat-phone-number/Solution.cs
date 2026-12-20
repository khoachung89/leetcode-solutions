public class Solution
{
    public string ReformatNumber(string number)
    {
        string digits = new string(number.Where(char.IsDigit).ToArray());
        var blocks = new List<string>();
        int i = 0, n = digits.Length;
        // Take blocks of 3 while more than 4 digits remain.
        while (n - i > 4)
        {
            blocks.Add(digits.Substring(i, 3));
            i += 3;
        }
        int rest = n - i;
        if (rest == 4)
        {
            blocks.Add(digits.Substring(i, 2));
            blocks.Add(digits.Substring(i + 2, 2));
        }
        else if (rest > 0)
        {
            blocks.Add(digits.Substring(i));
        }
        return string.Join("-", blocks);
    }
}
