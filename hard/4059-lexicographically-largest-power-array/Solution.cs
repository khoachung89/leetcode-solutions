public class Solution
{
    public int[] LargestPower(int[] nums)
    {
        // The permutation is kept as an ordered list of blocks; inside a block the order is
        // still free. Each bit, from high to low, refines the blocks as little as needed to
        // make its prefix as long as possible.
        var blocks = new List<List<int>> { new List<int>(nums) };
        var power = new int[15];
        for (int b = 14; b >= 0; b--)
        {
            int length = 0;
            for (int i = 0; i < blocks.Count; i++)
            {
                var block = blocks[i];
                var withBit = block.Where(x => ((x >> b) & 1) == 1).ToList();
                if (withBit.Count == block.Count)
                {
                    length += block.Count; // the whole block keeps the prefix going
                    continue;
                }
                length += withBit.Count; // the prefix stops inside this block
                if (withBit.Count > 0)
                {
                    // forced: elements with the bit go first
                    var without = block.Where(x => ((x >> b) & 1) == 0).ToList();
                    blocks[i] = withBit;
                    blocks.Insert(i + 1, without);
                }
                break;
            }
            power[14 - b] = length;
        }
        return power;
    }
}
