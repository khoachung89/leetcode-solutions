public class Solution
{
    private static readonly string[] Below20 = { "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
        "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
        "Seventeen", "Eighteen", "Nineteen" };
    private static readonly string[] Tens = { "", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety" };
    private static readonly string[] Scales = { "", "Thousand", "Million", "Billion" };

    public string NumberToWords(int num)
    {
        if (num == 0) return "Zero";
        var words = new List<string>();
        int scale = 0;
        while (num > 0)
        {
            int group = num % 1000; // the lowest three digits
            if (group != 0)
            {
                var part = Below1000(group);
                if (Scales[scale] != "") part.Add(Scales[scale]);
                words.InsertRange(0, part);
            }
            num /= 1000;
            scale++;
        }
        return string.Join(" ", words);
    }

    private static List<string> Below1000(int n)
    {
        var output = new List<string>();
        if (n >= 100)
        {
            output.Add(Below20[n / 100]);
            output.Add("Hundred");
            n %= 100;
        }
        if (n >= 20)
        {
            output.Add(Tens[n / 10]);
            n %= 10;
        }
        if (n != 0) output.Add(Below20[n]);
        return output;
    }
}
