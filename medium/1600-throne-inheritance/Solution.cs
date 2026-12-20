public class ThroneInheritance
{
    private readonly string king;
    private readonly Dictionary<string, List<string>> children = new(); // oldest child first
    private readonly HashSet<string> dead = new();

    public ThroneInheritance(string kingName)
    {
        king = kingName;
        children[kingName] = new List<string>();
    }

    public void Birth(string parentName, string childName)
    {
        if (!children.TryGetValue(parentName, out var kids))
        {
            kids = new List<string>();
            children[parentName] = kids;
        }
        kids.Add(childName);
        children[childName] = new List<string>();
    }

    public void Death(string name)
    {
        dead.Add(name);
    }

    public IList<string> GetInheritanceOrder()
    {
        // preorder walk of the family tree, skipping the dead
        var order = new List<string>();
        var stack = new Stack<string>();
        stack.Push(king);
        while (stack.Count > 0)
        {
            string person = stack.Pop();
            if (!dead.Contains(person)) order.Add(person);
            var kids = children[person];
            for (int k = kids.Count - 1; k >= 0; k--) stack.Push(kids[k]); // oldest on top
        }
        return order;
    }
}
