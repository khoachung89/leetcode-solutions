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

// Quad-tree node (LeetCode calls it Node in 427 and 558). The optional arguments cover LeetCode's
// three constructors: Node(), Node(val, isLeaf) and Node(val, isLeaf, topLeft, topRight, bottomLeft, bottomRight).
public class QuadNode
{
    public bool val;
    public bool isLeaf;
    public QuadNode topLeft;
    public QuadNode topRight;
    public QuadNode bottomLeft;
    public QuadNode bottomRight;
    public QuadNode(bool val = false, bool isLeaf = false, QuadNode topLeft = null, QuadNode topRight = null,
        QuadNode bottomLeft = null, QuadNode bottomRight = null)
    {
        this.val = val;
        this.isLeaf = isLeaf;
        this.topLeft = topLeft;
        this.topRight = topRight;
        this.bottomLeft = bottomLeft;
        this.bottomRight = bottomRight;
    }
}

// N-ary tree node (LeetCode calls it Node in 429, 559, 589, 590).
public class NaryNode
{
    public int val;
    public IList<NaryNode> children;
    public NaryNode(int val = 0, IList<NaryNode> children = null)
    {
        this.val = val;
        this.children = children ?? new List<NaryNode>();
    }
}

// Doubly linked list node with a child list (LeetCode calls it Node in 430).
public class MultilevelNode
{
    public int val;
    public MultilevelNode prev;
    public MultilevelNode next;
    public MultilevelNode child;
    public MultilevelNode(int val = 0, MultilevelNode prev = null, MultilevelNode next = null, MultilevelNode child = null)
    {
        this.val = val;
        this.prev = prev;
        this.next = next;
        this.child = child;
    }
}

// LeetCode 470's API base class: Solution derives from it and calls Rand7() (rand7 also works),
// a uniform random integer in 1..7. The harness resets HarnessCalls and sets HarnessLimit before a case.
public class SolBase
{
    public long HarnessCalls;
    public long HarnessLimit = long.MaxValue; // more calls throw at once (stops an endless rejection loop)

    public int Rand7()
    {
        if (++HarnessCalls > HarnessLimit) throw new Exception($"rand7 called more than {HarnessLimit} times");
        return Random.Shared.Next(1, 8);
    }

    public int rand7() => Rand7();
}

// LeetCode 690's Employee: id, importance and the ids of the direct subordinates.
public class Employee
{
    public int id;
    public int importance;
    public IList<int> subordinates;
    public Employee() { subordinates = new List<int>(); }
    public Employee(int id, int importance, IList<int> subordinates = null)
    {
        this.id = id;
        this.importance = importance;
        this.subordinates = subordinates ?? new List<int>();
    }
}

// LeetCode 843's Master: Guess(word) (guess also works) returns how many positions of word hold the
// same letter as the secret, or -1 for a word that is not in the list (that call still counts).
// The harness builds it from the input [words, secret, allowedGuesses]; a call past allowedGuesses throws at once.
public class Master
{
    public const string Found = "You guessed the secret word correctly.";
    public const string NotFound = "Either you took too many guesses, or you did not find the secret word.";
    private readonly HashSet<string> words;
    private readonly string secret;
    public readonly int Allowed;
    public int Calls;
    public bool IsFound;

    public Master(IList<string> words, string secret, int allowedGuesses)
    {
        if (words.Distinct().Count() != words.Count) throw new Exception("Master: words must be distinct");
        if (!words.Contains(secret)) throw new Exception("Master: secret must be one of the words");
        if (words.Any(w => w.Length != secret.Length)) throw new Exception("Master: every word must have the secret's length");
        if (allowedGuesses < 1) throw new Exception("Master: allowedGuesses must be a positive integer");
        this.words = new HashSet<string>(words);
        this.secret = secret;
        Allowed = allowedGuesses;
    }

    public int Guess(string word)
    {
        if (++Calls > Allowed) throw new Exception($"master.guess called more than {Allowed} times (allowedGuesses)");
        if (word == null || !words.Contains(word)) return -1;
        if (word == secret) IsFound = true;
        int m = 0;
        for (int i = 0; i < word.Length; i++) if (word[i] == secret[i]) m++;
        return m;
    }

    public int guess(string word) => Guess(word);

    // LeetCode's judge message: found when the secret was guessed within allowedGuesses.
    public string Verdict() => IsFound ? Found : NotFound;
}

// LeetCode 1095's MountainArray: Get(index) (get also works) returns the element at index, Length()
// (length also works) the number of elements. The harness builds it from the input [target, arr]; arr
// must be a mountain. Get calls are counted: the call past the limit (LeetCode's 100) throws at once,
// and so does an index outside the array. Length is free.
public class MountainArray
{
    public const int GetLimit = 100;
    private readonly int[] arr;
    public readonly int Limit;
    public int Calls;

    public MountainArray(int[] arr, int limit = GetLimit)
    {
        if (arr == null || arr.Length < 3) throw new Exception("MountainArray: arr must be a list of at least 3 integers");
        int i = 0;
        while (i + 1 < arr.Length && arr[i] < arr[i + 1]) i++;
        int peak = i;
        while (i + 1 < arr.Length && arr[i] > arr[i + 1]) i++;
        if (peak == 0 || peak == arr.Length - 1 || i != arr.Length - 1)
            throw new Exception("MountainArray: arr must rise strictly to a peak inside it, then fall strictly");
        this.arr = (int[])arr.Clone();
        Limit = limit;
    }

    public int Get(int index)
    {
        if (++Calls > Limit) throw new Exception($"MountainArray.get called more than {Limit} times");
        if (index < 0 || index >= arr.Length)
            throw new Exception($"MountainArray.get({index}): index outside 0..{arr.Length - 1}");
        return arr[index];
    }

    public int get(int index) => Get(index);

    public int Length() => arr.Length;

    public int length() => Length();
}

// LeetCode 1237's CustomFunction: f(x, y) (F also works) evaluates the hidden function picked by
// function_id (1: x + y, 2: x * y, 3: x^2 + y, 4: x + y^2, 5: x^2 + y^2, 6: (x + y)^2, 7: x^3 + y^3,
// 8: x^2 * y, 9: x * y^2). x and y must be in 1..1000 (LeetCode's range), else f throws.
public class CustomFunction
{
    public const int MaxArg = 1000;
    private readonly int id;
    public int Calls;

    public CustomFunction(int functionId)
    {
        if (functionId < 1 || functionId > 9) throw new Exception("CustomFunction: function_id must be in 1..9");
        id = functionId;
    }

    public int f(int x, int y)
    {
        Calls++;
        if (x < 1 || x > MaxArg) throw new Exception($"CustomFunction.f: x = {x} is outside 1..{MaxArg}");
        if (y < 1 || y > MaxArg) throw new Exception($"CustomFunction.f: y = {y} is outside 1..{MaxArg}");
        return id switch
        {
            1 => x + y,
            2 => x * y,
            3 => x * x + y,
            4 => x + y * y,
            5 => x * x + y * y,
            6 => (x + y) * (x + y),
            7 => x * x * x + y * y * y,
            8 => x * x * y,
            _ => x * y * y,
        };
    }

    public int F(int x, int y) => f(x, y);
}
