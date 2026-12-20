public class Solution
{
    public long MaxStrength(int[] nums)
    {
        if (nums.Length == 1) return nums[0];
        var negatives = nums.Where(x => x < 0).OrderBy(x => x).ToList();
        var chosen = nums.Where(x => x > 0).ToList();
        if (negatives.Count % 2 == 1) negatives.RemoveAt(negatives.Count - 1); // drop the negative closest to zero
        chosen.AddRange(negatives);
        if (chosen.Count == 0) return 0; // only zeros (and maybe one negative) are left
        long product = 1;
        foreach (int x in chosen) product *= x;
        return product;
    }
}
