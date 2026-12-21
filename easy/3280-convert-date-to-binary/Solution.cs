public class Solution
{
    public string ConvertDateToBinary(string date)
    {
        // each part becomes its binary form without leading zeros
        return string.Join("-", date.Split('-').Select(part => Convert.ToString(int.Parse(part), 2)));
    }
}
