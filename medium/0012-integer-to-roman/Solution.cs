using System.Text;

public class Solution
{
    // Every symbol value, including the six subtractive pairs, largest first.
    private static readonly int[] Values = { 1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1 };
    private static readonly string[] Symbols = { "M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I" };

    public string IntToRoman(int num)
    {
        var sb = new StringBuilder();
        for (int i = 0; i < Values.Length; i++)
        {
            // Take this symbol as many times as it fits.
            while (num >= Values[i])
            {
                sb.Append(Symbols[i]);
                num -= Values[i];
            }
        }
        return sb.ToString();
    }
}
