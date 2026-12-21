public class Solution
{
    public int FirstUniqueFreq(int[] nums)
    {
        var freq = new Dictionary<int, int>();
        foreach (int x in nums) freq[x] = freq.GetValueOrDefault(x) + 1;
        var freqOfFreq = new Dictionary<int, int>();
        foreach (int f in freq.Values) freqOfFreq[f] = freqOfFreq.GetValueOrDefault(f) + 1;
        foreach (int x in nums) if (freqOfFreq[freq[x]] == 1) return x;
        return -1;
    }
}
