public class Solution
{
    public int MinimumSum(int num)
    {
        var d = num.ToString().Select(c => c - '0').OrderBy(x => x).ToArray();
        // The two smallest digits take the tens places, the two largest the units.
        return (d[0] + d[1]) * 10 + d[2] + d[3];
    }
}
