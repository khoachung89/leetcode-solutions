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
// The harness sets HarnessBadVersion and HarnessLimit before each call and reads HarnessCalls afterwards.
public class VersionControl
{
    public int HarnessBadVersion = int.MaxValue;
    public long HarnessCalls;
    public long HarnessLimit = long.MaxValue; // more calls throw at once (stops a linear scan)

    public bool IsBadVersion(int version)
    {
        if (++HarnessCalls > HarnessLimit) throw new Exception($"isBadVersion called more than {HarnessLimit} times");
        return version >= HarnessBadVersion;
    }
}

// LeetCode 374's API base class: Solution derives from it and calls guess (LeetCode's spelling; Guess also works).
// guess(num) returns -1 if num is higher than the pick, 1 if lower, 0 if equal.
// The harness sets HarnessPick and HarnessLimit before each call and reads HarnessCalls afterwards.
public class GuessGame
{
    public int HarnessPick = 1;
    public long HarnessCalls;
    public long HarnessLimit = long.MaxValue; // more calls throw at once (stops a linear scan)

    public int guess(int num)
    {
        if (++HarnessCalls > HarnessLimit) throw new Exception($"guess called more than {HarnessLimit} times");
        return num > HarnessPick ? -1 : num < HarnessPick ? 1 : 0;
    }

    public int Guess(int num) => guess(num);
}

// LeetCode's NestedInteger (341, 385): holds either one integer or a list of NestedIntegers.
public class NestedInteger
{
    private int value;
    private List<NestedInteger> list;

    // An empty nested list.
    public NestedInteger() { list = new List<NestedInteger>(); }

    // A single integer.
    public NestedInteger(int value) { this.value = value; }

    public bool IsInteger() => list == null;

    // The integer it holds (0 if it holds a list).
    public int GetInteger() => list == null ? value : 0;

    public void SetInteger(int value) { this.value = value; list = null; }

    // Append ni; an integer holder becomes a list first (as on LeetCode).
    public void Add(NestedInteger ni)
    {
        list ??= new List<NestedInteger>();
        list.Add(ni);
    }

    // The list it holds, or null if it holds an integer.
    public IList<NestedInteger> GetList() => list;
}
