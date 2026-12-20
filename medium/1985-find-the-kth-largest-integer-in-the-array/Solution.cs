public class Solution
{
    public string KthLargestNumber(string[] nums, int k)
    {
        // No leading zeros: a longer string is a larger number; equal lengths compare as text.
        var sorted = (string[])nums.Clone();
        Array.Sort(sorted, (a, b) =>
            a.Length != b.Length ? b.Length.CompareTo(a.Length) : string.CompareOrdinal(b, a));
        return sorted[k - 1];
    }
}
