public class Solution
{
    public long BeautifulSubarrays(int[] nums)
    {
        // A subarray can be zeroed exactly when every bit appears an even number of times,
        // i.e. its XOR is 0, i.e. two prefix XORs are equal.
        var seen = new Dictionary<int, int> { [0] = 1 };
        int prefix = 0;
        long count = 0; // up to n(n+1)/2 ~ 5 * 10^9: needs 64 bits
        foreach (int x in nums)
        {
            prefix ^= x;
            seen.TryGetValue(prefix, out int c);
            count += c;
            seen[prefix] = c + 1;
        }
        return count;
    }
}
