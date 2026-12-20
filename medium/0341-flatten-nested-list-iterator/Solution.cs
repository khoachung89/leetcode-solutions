// NestedInteger (tools/cs/Structures.cs, as on LeetCode): IsInteger(), GetInteger(), GetList().
public class NestedIterator
{
    // A depth-first walk paused between items: each frame is a list and the index of its next item.
    private readonly List<IList<NestedInteger>> lists = new();
    private readonly List<int> index = new();

    public NestedIterator(IList<NestedInteger> nestedList)
    {
        lists.Add(nestedList);
        index.Add(0);
    }

    public bool HasNext()
    {
        // Advance until the top frame points at an integer, or nothing is left.
        while (lists.Count > 0)
        {
            int top = lists.Count - 1;
            var items = lists[top];
            int i = index[top];
            if (i == items.Count)
            {
                lists.RemoveAt(top); // this list is finished
                index.RemoveAt(top);
            }
            else if (items[i].IsInteger()) return true;
            else
            {
                index[top] = i + 1; // step past the inner list, then walk into it
                lists.Add(items[i].GetList());
                index.Add(0);
            }
        }
        return false;
    }

    public int Next()
    {
        HasNext(); // moves the top frame onto an integer (LeetCode calls HasNext first anyway)
        int top = lists.Count - 1;
        return lists[top][index[top]++].GetInteger();
    }
}
