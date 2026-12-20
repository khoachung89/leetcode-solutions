public class Solution
{
    public string DiscountPrices(string sentence, int discount)
    {
        var words = sentence.Split(' ');
        for (int i = 0; i < words.Length; i++)
        {
            string w = words[i];
            if (w.Length > 1 && w[0] == '$' && w.Skip(1).All(ch => ch >= '0' && ch <= '9'))
            {
                // price * (100 - discount) is the new price in cents, exactly
                long cents = long.Parse(w.Substring(1)) * (100 - discount);
                words[i] = "$" + (cents / 100) + "." + (cents % 100).ToString("D2");
            }
        }
        return string.Join(" ", words);
    }
}
