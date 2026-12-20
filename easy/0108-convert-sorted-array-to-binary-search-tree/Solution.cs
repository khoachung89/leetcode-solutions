/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode SortedArrayToBST(int[] nums)
    {
        return Build(nums, 0, nums.Length - 1); // recursion depth is only O(log n)
    }

    // Balanced BST holding nums[lo..hi] (inclusive).
    private static TreeNode Build(int[] nums, int lo, int hi)
    {
        if (lo > hi) return null;
        int mid = (lo + hi) / 2; // middle element (the left one of two middles)
        return new TreeNode(nums[mid], Build(nums, lo, mid - 1), Build(nums, mid + 1, hi));
    }
}
