// Shared LeetCode data structures, visible to every C# solution (global namespace).
public class ListNode
{
    public int val;
    public ListNode next;
    public ListNode(int val = 0, ListNode next = null)
    {
        this.val = val;
        this.next = next;
    }
}

public class TreeNode
{
    public int val;
    public TreeNode left;
    public TreeNode right;
    public TreeNode(int val = 0, TreeNode left = null, TreeNode right = null)
    {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

// Binary tree node with a next pointer (LeetCode calls it Node in 116/117).
public class TreeLinkNode
{
    public int val;
    public TreeLinkNode left;
    public TreeLinkNode right;
    public TreeLinkNode next;
    public TreeLinkNode(int val = 0, TreeLinkNode left = null, TreeLinkNode right = null, TreeLinkNode next = null)
    {
        this.val = val;
        this.left = left;
        this.right = right;
        this.next = next;
    }
}

// List node with a random pointer (LeetCode calls it Node in 138).
public class RandomListNode
{
    public int val;
    public RandomListNode next;
    public RandomListNode random;
    public RandomListNode(int val = 0)
    {
        this.val = val;
        this.next = null;
        this.random = null;
    }
}

// Undirected graph node (LeetCode calls it Node in 133).
public class GraphNode
{
    public int val;
    public IList<GraphNode> neighbors;
    public GraphNode(int val = 0, IList<GraphNode> neighbors = null)
    {
        this.val = val;
        this.neighbors = neighbors ?? new List<GraphNode>();
    }
}

// LeetCode 278's API base class: Solution derives from it and calls IsBadVersion.
// The harness sets HarnessBadVersion before each call and reads HarnessCalls afterwards.
public class VersionControl
{
    public int HarnessBadVersion = int.MaxValue;
    public long HarnessCalls;

    public bool IsBadVersion(int version)
    {
        HarnessCalls++;
        return version >= HarnessBadVersion;
    }
}
