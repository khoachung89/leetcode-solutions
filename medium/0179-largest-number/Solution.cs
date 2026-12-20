public class Solution
{
    public string LargestNumber(int[] nums)
    {
        var parts = nums.Select(x => x.ToString()).ToArray();
        // a goes before b when the concatenation a+b is larger than b+a.
        Array.Sort(parts, (a, b) => string.CompareOrdinal(b + a, a + b));
        // All zeros: the biggest piece is "0", so the answer is a single "0".
        return parts[0] == "0" ? "0" : string.Concat(parts);
    }
}
