public class Solution
{
    public long MakeSimilar(int[] nums, int[] target)
    {
        // Each operation moves 2 units between two elements of the same
        // parity, so match odds with odds and evens with evens, both sorted.
        var nOdd = nums.Where(x => x % 2 == 1).OrderBy(x => x).ToArray();
        var nEven = nums.Where(x => x % 2 == 0).OrderBy(x => x).ToArray();
        var tOdd = target.Where(x => x % 2 == 1).OrderBy(x => x).ToArray();
        var tEven = target.Where(x => x % 2 == 0).OrderBy(x => x).ToArray();
        long diff = 0;
        for (int i = 0; i < nOdd.Length; i++) diff += Math.Abs(nOdd[i] - tOdd[i]);
        for (int i = 0; i < nEven.Length; i++) diff += Math.Abs(nEven[i] - tEven[i]);
        // Every operation closes 4 units of total absolute difference.
        return diff / 4;
    }
}
