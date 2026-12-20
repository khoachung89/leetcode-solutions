public class Solution
{
    public IList<int> SequentialDigits(int low, int high)
    {
        const string digits = "123456789";
        var res = new List<int>();
        // Shorter numbers are smaller, and for one length a later start is larger,
        // so this order already produces the answers sorted.
        for (int length = low.ToString().Length; length <= high.ToString().Length; length++)
        {
            for (int start = 0; start + length <= 9; start++)
            {
                int num = int.Parse(digits.Substring(start, length));
                if (num >= low && num <= high) res.Add(num);
            }
        }
        return res;
    }
}
