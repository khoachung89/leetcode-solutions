public class Solution
{
    private sealed class TrieNode
    {
        public readonly Dictionary<int, TrieNode> Next = new Dictionary<int, TrieNode>();
    }

    public int CountDistinct(int[] nums, int k, int p)
    {
        // A trie over subarrays: every new trie node is one new distinct subarray.
        var root = new TrieNode();
        int count = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            var node = root;
            int divisible = 0;
            for (int j = i; j < nums.Length; j++)
            {
                if (nums[j] % p == 0 && ++divisible > k) break;
                if (!node.Next.TryGetValue(nums[j], out var child))
                {
                    child = new TrieNode();
                    node.Next[nums[j]] = child;
                    count++;
                }
                node = child;
            }
        }
        return count;
    }
}
