// Runs the C# solutions against tests.json files.
// Usage: dotnet Harness.dll <manifest.json>
// manifest: [{ "key": "...", "ns": "LC.P0001", "tests": "/abs/tests.json" }]
using System.Collections;
using System.Reflection;
using System.Text.Json;
using System.Text.Json.Nodes;

public static class Harness
{
    static readonly JsonSerializerOptions Opts = new()
    {
        IncludeFields = true,
        NumberHandling = System.Text.Json.Serialization.JsonNumberHandling.AllowNamedFloatingPointLiterals,
    };

    public static int Main(string[] args)
    {
        var manifest = JsonNode.Parse(File.ReadAllText(args[0])).AsArray();
        var asm = typeof(Harness).Assembly;
        var report = new JsonObject();
        foreach (var item in manifest)
        {
            string key = item["key"].GetValue<string>();
            try
            {
                var spec = JsonNode.Parse(File.ReadAllText(item["tests"].GetValue<string>())).AsObject();
                string ns = item["ns"].GetValue<string>();
                var results = new JsonArray();
                foreach (var tc in spec["cases"].AsArray())
                {
                    try
                    {
                        results.Add(spec["design"]?.GetValue<bool>() == true
                            ? RunDesign(asm, ns, spec, tc.AsObject())
                            : RunCase(asm, ns, spec, tc.AsObject()));
                    }
                    catch (Exception e)
                    {
                        var inner = e is TargetInvocationException t && t.InnerException != null ? t.InnerException : e;
                        results.Add(new JsonObject { ["error"] = inner.GetType().Name + ": " + inner.Message });
                    }
                }
                report[key] = new JsonObject { ["results"] = results };
            }
            catch (Exception e)
            {
                report[key] = new JsonObject { ["error"] = e.GetType().Name + ": " + e.Message };
            }
        }
        Console.Out.Write(report.ToJsonString());
        return 0;
    }

    static JsonObject RunCase(Assembly asm, string ns, JsonObject spec, JsonObject tc)
    {
        var type = asm.GetType(ns + ".Solution") ?? throw new Exception("type not found: " + ns + ".Solution");
        string fname = spec["function"].GetValue<string>();
        var input = tc["input"].AsArray();
        string whole = spec["types"]?["input"]?.GetValue<string>();
        bool intersect = whole == "IntersectLists";
        bool interactive = whole == "BadVersion" || whole == "GuessGame";
        bool master = whole == "Master";
        bool mountain = whole == "MountainArray";
        bool custom = whole == "CustomFunction";
        bool clonedTree = whole == "ClonedTree";
        int argCount = clonedTree ? 3 : intersect || master || mountain || custom ? 2 : whole == "ListAndNode" || interactive ? 1 : whole == "Rand7" ? 0 : input.Count;
        var method = type.GetMethods(BindingFlags.Public | BindingFlags.Instance | BindingFlags.Static)
            .Where(m => string.Equals(m.Name, fname, StringComparison.OrdinalIgnoreCase) && m.GetParameters().Length == argCount)
            .FirstOrDefault() ?? throw new Exception("method not found: " + fname);
        var ps = method.GetParameters();
        var argTypes = spec["types"]?["args"]?.AsArray();
        string retType = spec["types"]?["return"]?.GetValue<string>();
        string ArgType(int i) => intersect ? "ListNode" : whole == "ListAndNode" ? "ListAndNode" : interactive ? null
            : master || mountain ? (i == 1 ? "Ignored" : null)
            : custom ? (i == 0 ? "Ignored" : null)
            : clonedTree ? (i == 2 ? "TreeNodeRef" : "TreeNode")
            : argTypes != null && i < argTypes.Count ? argTypes[i]?.GetValue<string>() : null;
        var ctx = new Ctx();
        var callArgs = new object[ps.Length];
        object target = method.IsStatic ? null : Activator.CreateInstance(type);
        if (whole == "Rand7") return RunRand7(target, method, input);
        VersionControl versions = null;
        GuessGame game = null;
        if (intersect)
        {
            var (headA, headB, shared) = BuildIntersectLists(input);
            ctx.Intersect = shared;
            callArgs[0] = headA;
            callArgs[1] = headB;
        }
        else if (clonedTree)
        {
            // LeetCode 1379: [tree, target] -> GetTargetCopy(original, cloned, target)
            var (original, cloned, node, want, k) = BuildClonedTree(input);
            ctx.Tree = original;
            ctx.HasTree = true;
            ctx.Clone = cloned;
            ctx.CloneTarget = want;
            ctx.CloneIndex = k;
            ctx.HasCloneTarget = true;
            callArgs[0] = original;
            callArgs[1] = cloned;
            callArgs[2] = node;
        }
        else if (whole == "ListAndNode")
        {
            var (head, node) = BuildListAndNode(input);
            ctx.ListHead = head;
            callArgs[0] = node;
        }
        else if (whole == "BadVersion")
        {
            var (n, bad) = CheckBadVersion(input);
            versions = target as VersionControl ?? throw new Exception("BadVersion: Solution must derive from VersionControl");
            versions.HarnessBadVersion = bad;
            versions.HarnessCalls = 0;
            versions.HarnessLimit = BadVersionCallLimit(n);
            callArgs[0] = n;
        }
        else if (whole == "GuessGame")
        {
            var (n, pick) = CheckGuessGame(input);
            game = target as GuessGame ?? throw new Exception("GuessGame: Solution must derive from GuessGame");
            game.HarnessPick = pick;
            game.HarnessCalls = 0;
            game.HarnessLimit = BadVersionCallLimit(n);
            callArgs[0] = n;
        }
        else if (master)
        {
            // LeetCode 843: [words, secret, allowedGuesses] -> findSecretWord(words, master)
            var words = input[0].AsArray().Select(w => w.GetValue<string>()).ToList();
            var api = new Master(words, input[1].GetValue<string>(), input[2].GetValue<int>());
            callArgs[0] = ToIn(input[0], ps[0].ParameterType);
            callArgs[1] = api;
            method.Invoke(target, callArgs); // returns nothing: the result is LeetCode's verdict
            return new JsonObject { ["ret"] = api.Verdict(), ["args"] = new JsonArray(ToOut(callArgs[0]), null) };
        }
        else if (mountain)
        {
            // LeetCode 1095: [target, arr] -> FindInMountainArray(target, mountainArr)
            var arr = input[1].AsArray().Select(x => x.GetValue<int>()).ToArray();
            callArgs[0] = input[0].GetValue<int>();
            callArgs[1] = new MountainArray(arr);
        }
        else if (custom)
        {
            // LeetCode 1237: [function_id, z] -> FindSolution(customfunction, z)
            if (input.Count != 2) throw new Exception("CustomFunction: input must be [function_id, z]");
            int z = input[1].GetValue<int>();
            if (z < 1) throw new Exception("CustomFunction: z must be a positive integer");
            callArgs[0] = new CustomFunction(input[0].GetValue<int>());
            callArgs[1] = z;
        }
        else
            callArgs = BuildArgs(ps, input, i => ArgType(i), ctx);
        object ret = method.Invoke(target, callArgs);
        if (versions != null)
        {
            int limit = BadVersionCallLimit((int)callArgs[0]);
            if (versions.HarnessCalls > limit)
                throw new Exception($"isBadVersion called {versions.HarnessCalls} times, limit {limit}");
        }
        if (game != null)
        {
            int limit = BadVersionCallLimit((int)callArgs[0]);
            if (game.HarnessCalls > limit)
                throw new Exception($"guess called {game.HarnessCalls} times, limit {limit}");
        }
        var rt = method.ReturnType;
        JsonNode retOut = rt == typeof(void) ? null
            : retType != null ? ToOut(ret, retType, ctx)
            : ret == null && (rt == typeof(ListNode) || rt == typeof(TreeNode) || rt == typeof(TreeLinkNode)
                              || rt == typeof(RandomListNode) || rt == typeof(GraphNode) || rt == typeof(QuadNode)
                              || rt == typeof(NaryNode) || rt == typeof(MultilevelNode)) ? new JsonArray()
            : ToOut(ret, null, ctx);
        // arguments are read back without the deep-copy check
        var argCtx = new Ctx { Cycle = ctx.Cycle, Intersect = ctx.Intersect, Tree = ctx.Tree, ListHead = ctx.ListHead };
        var argsOut = new JsonArray();
        for (int i = 0; i < callArgs.Length; i++) argsOut.Add(ToOut(callArgs[i], ArgType(i), argCtx));
        return new JsonObject { ["ret"] = retOut, ["args"] = argsOut };
    }

    // LeetCode 470: Solution derives from SolBase (Rand7); one object, its method is called n times.
    // The result is a histogram [[value, times], ...] like a $sample op.
    static JsonObject RunRand7(object target, MethodInfo method, JsonArray input)
    {
        int n = input[0].GetValue<int>();
        if (n <= 0 || n > PseudoLimit) throw new Exception($"Rand7: n must be in 1..{PseudoLimit}");
        var api = target as SolBase ?? throw new Exception("Rand7: Solution must derive from SolBase");
        api.HarnessCalls = 0;
        api.HarnessLimit = 100L * n + 100; // rejection sampling needs about 2.45 calls on average
        var hist = new Dictionary<string, JsonArray>();
        var order = new List<string>();
        for (int k = 0; k < n; k++)
        {
            var v = ToOut(method.Invoke(target, null));
            string key = v?.ToJsonString() ?? "null";
            if (hist.TryGetValue(key, out var pair)) pair[1] = pair[1].GetValue<int>() + 1;
            else { hist[key] = new JsonArray(v, JsonValue.Create(1)); order.Add(key); }
        }
        if (api.HarnessCalls < n)
            throw new Exception($"rand7 called {api.HarnessCalls} times for {n} calls: the result must come from rand7");
        return new JsonObject { ["ret"] = new JsonArray(order.Select(key => (JsonNode)hist[key]).ToArray()), ["args"] = new JsonArray() };
    }

    // Design problems. Optional spec "types": {"ctor": [type, ...], "methods": {"name": {"args": [...], "return": type}}}.
    static JsonObject RunDesign(Assembly asm, string ns, JsonObject spec, JsonObject tc)
    {
        var ops = tc["ops"].AsArray();
        var argLists = tc["args"].AsArray();
        var outArr = new JsonArray();
        string className = ops[0].GetValue<string>();
        var type = asm.GetType(ns + "." + className) ?? throw new Exception("type not found: " + className);
        var types = spec["types"]?.AsObject();
        var ctx = new Ctx { Results = new List<object>() };
        object obj = null;
        for (int i = 0; i < ops.Count; i++)
        {
            var a = i < argLists.Count ? argLists[i]?.AsArray() ?? new JsonArray() : new JsonArray();
            string name = ops[i].GetValue<string>();
            if (name == "$drain" || name == "$sample" || name == "$seq")
            {
                ctx.Results.Add(null);
                outArr.Add(PseudoOp(type, obj, name, a, types, ctx));
                continue;
            }
            bool isCtor = i == 0 || name == className; // the class name again builds a fresh object
            var mt = isCtor ? null : types?["methods"]?[name]?.AsObject();
            var at = isCtor ? types?["ctor"]?.AsArray() : mt?["args"]?.AsArray();
            string retType = mt?["return"]?.GetValue<string>();
            if (isCtor)
            {
                var ctor = type.GetConstructors().First(c => c.GetParameters().Length == a.Count);
                obj = ctor.Invoke(ConvertArgs(ctor.GetParameters(), a, at, ctx));
                ctx.Results.Add(null);
                outArr.Add(null);
                continue;
            }
            var m = type.GetMethods(BindingFlags.Public | BindingFlags.Instance)
                .First(x => string.Equals(x.Name, name, StringComparison.OrdinalIgnoreCase) && x.GetParameters().Length == a.Count);
            object r = m.Invoke(obj, ConvertArgs(m.GetParameters(), a, at, ctx));
            ctx.Results.Add(r);
            outArr.Add(m.ReturnType == typeof(void) ? null : retType != null ? ToOut(r, retType, ctx) : ToOut(r));
        }
        return new JsonObject { ["ret"] = outArr, ["args"] = new JsonArray() };
    }

    const int PseudoLimit = 1_000_000; // most items a $drain may produce / calls a $sample may make

    // $drain: call HasNext()/Next() until HasNext() is false (LeetCode's driver for iterator problems) and
    // return the produced list; args are optional method names [hasNext, next].
    // $sample: args [method, count, ...methodArgs]; call the method count times and return a histogram
    // [[value, times], ...] of the converted results (judged with $distribution and friends).
    // With method "$seq" the rest of the args are calls [method, ...args]: each of the count rounds runs
    // them all (Seq) and the histogram counts the resulting lists.
    // $seq: args [[method, ...args], ...]; run the calls in order and return the list of their results.
    static JsonNode PseudoOp(Type type, object obj, string op, JsonArray a, JsonObject types, Ctx ctx)
    {
        MethodInfo Find(string name, int argc) => type.GetMethods(BindingFlags.Public | BindingFlags.Instance)
            .FirstOrDefault(x => string.Equals(x.Name, name, StringComparison.OrdinalIgnoreCase) && x.GetParameters().Length == argc)
            ?? throw new Exception($"{op}: method not found: {name}");
        JsonNode Convert(object r, MethodInfo m, string retType) =>
            m.ReturnType == typeof(void) ? null : retType != null ? ToOut(r, retType, ctx) : ToOut(r);
        // $seq: calls [[method, ...args], ...] in order; the list of their converted results, leaving out
        // calls whose method's return type is "Ignored" (such as reset).
        JsonArray Seq(JsonArray calls)
        {
            var got = new JsonArray();
            foreach (var c in calls)
            {
                if (c is not JsonArray call || call.Count == 0 || call[0] is not JsonValue nv || !nv.TryGetValue<string>(out var mname))
                    throw new Exception("$seq: args must be a list of calls [method, ...args]");
                var cargs = new JsonArray(call.Skip(1).Select(x => x?.DeepClone()).ToArray());
                var cm = Find(mname, cargs.Count);
                var cmt = types?["methods"]?[mname]?.AsObject();
                string crt = cmt?["return"]?.GetValue<string>();
                object r = cm.Invoke(obj, ConvertArgs(cm.GetParameters(), cargs, cmt?["args"]?.AsArray(), ctx));
                if (crt != "Ignored") got.Add(Convert(r, cm, crt));
            }
            return got;
        }
        if (op == "$seq") return Seq(a);
        if (op == "$drain")
        {
            string hasName = a.Count > 0 ? a[0].GetValue<string>() : "hasNext";
            string nextName = a.Count > 1 ? a[1].GetValue<string>() : "next";
            var hasNext = Find(hasName, 0);
            var next = Find(nextName, 0);
            string rt = types?["methods"]?[nextName]?["return"]?.GetValue<string>();
            var got = new JsonArray();
            while ((bool)hasNext.Invoke(obj, null))
            {
                got.Add(Convert(next.Invoke(obj, null), next, rt));
                if (got.Count > PseudoLimit) throw new Exception($"$drain: more than {PseudoLimit} items (hasNext never false?)");
            }
            return got;
        }
        string name = a[0].GetValue<string>();
        int count = a[1].GetValue<int>();
        if (count <= 0 || count > PseudoLimit) throw new Exception($"$sample: count must be in 1..{PseudoLimit}");
        var margs = new JsonArray(a.Skip(2).Select(x => x?.DeepClone()).ToArray());
        if (name == "$seq")
        {
            if ((long)count * Math.Max(1, margs.Count) > PseudoLimit)
                throw new Exception($"$sample of $seq: count * calls must be at most {PseudoLimit}");
            var seqHist = new Dictionary<string, JsonArray>();
            var seqOrder = new List<string>();
            for (int k = 0; k < count; k++)
            {
                var v = Seq(margs);
                string key = v.ToJsonString();
                if (seqHist.TryGetValue(key, out var pair)) pair[1] = pair[1].GetValue<int>() + 1;
                else { seqHist[key] = new JsonArray(v, JsonValue.Create(1)); seqOrder.Add(key); }
            }
            return new JsonArray(seqOrder.Select(key => (JsonNode)seqHist[key]).ToArray());
        }
        var m = Find(name, margs.Count);
        var mt = types?["methods"]?[name]?.AsObject();
        var at = mt?["args"]?.AsArray();
        string retType = mt?["return"]?.GetValue<string>();
        var hist = new Dictionary<string, JsonArray>();
        var order = new List<string>();
        for (int k = 0; k < count; k++)
        {
            var v = Convert(m.Invoke(obj, ConvertArgs(m.GetParameters(), margs, at, ctx)), m, retType);
            string key = v?.ToJsonString() ?? "null";
            if (hist.TryGetValue(key, out var pair)) pair[1] = pair[1].GetValue<int>() + 1;
            else { hist[key] = new JsonArray(v, JsonValue.Create(1)); order.Add(key); }
        }
        return new JsonArray(order.Select(key => (JsonNode)hist[key]).ToArray());
    }

    static object[] ConvertArgs(ParameterInfo[] ps, JsonArray a, JsonArray types, Ctx ctx) =>
        BuildArgs(ps, a, i => types != null && i < types.Count ? types[i]?.GetValue<string>() : null, ctx);

    // Convert one call's JSON arguments. TreeNodeRef arguments are resolved last, in the first TreeNode
    // argument built for this call (or earlier in a design case). In a design case {"$ret": i} is
    // replaced by the raw value op i returned.
    static object[] BuildArgs(ParameterInfo[] ps, JsonArray a, Func<int, string> typeOf, Ctx ctx)
    {
        var res = new object[ps.Length];
        for (int i = 0; i < ps.Length; i++)
        {
            string typ = typeOf(i);
            if (ctx.Results != null && a[i] is JsonObject o && o.Count == 1 && o.ContainsKey("$ret"))
                res[i] = ctx.Results[o["$ret"].GetValue<int>()];
            else if (typ != "TreeNodeRef")
            {
                res[i] = ToIn(a[i], ps[i].ParameterType, typ, ctx);
                if (ps[i].ParameterType == typeof(TreeNode) && !ctx.HasTree) { ctx.Tree = (TreeNode)res[i]; ctx.HasTree = true; }
            }
        }
        for (int i = 0; i < ps.Length; i++)
            if (typeOf(i) == "TreeNodeRef") res[i] = FindTreeNode(ctx.Tree, a[i]);
        return res;
    }

    // Per-call state: input nodes (for the deep-copy check) and the nodes of a CycleList argument.
    sealed class Ctx
    {
        public readonly HashSet<object> Inputs = new(ReferenceEqualityComparer.Instance);
        public List<ListNode> Cycle;
        public ListNode Intersect; // the shared node of an IntersectLists input (null: the lists do not meet)
        public TreeNode Tree; // the first TreeNode argument, where TreeNodeRef values are looked up
        public bool HasTree;
        public ListNode ListHead; // head of a ListAndNode input
        public TreeNode Clone; // the cloned tree of a ClonedTree input (Tree is the original)
        public TreeNode CloneTarget; // the cloned tree's node at the target's level-order position
        public int CloneIndex; // that position
        public bool HasCloneTarget;
        public List<object> Results; // raw return values of a design case so far (for {"$ret": i})
    }

    static object ToIn(JsonNode node, Type t) => ToIn(node, t, null, new Ctx());

    static object ToIn(JsonNode node, Type t, string typ, Ctx ctx)
    {
        if (typ == "TreeNodeRef") return FindTreeNode(ctx.Tree, node);
        if (typ == "Iterator")
        {
            // LeetCode's C# PeekingIterator gets an IEnumerator<int> already moved to the first element.
            IEnumerator<int> it = node.AsArray().Select(v => v.GetValue<int>()).ToList().GetEnumerator();
            it.MoveNext();
            return it;
        }
        if (typ == "NestedInteger" || t == typeof(NestedInteger)) return BuildNested(node);
        if (typ == "NestedInteger[]" || t == typeof(IList<NestedInteger>) || t == typeof(List<NestedInteger>))
            return node.AsArray().Select(BuildNested).ToList();
        if (typ == "CycleList")
        {
            var (head, nodes) = BuildCycleList(node.AsArray());
            ctx.Cycle ??= nodes;
            return head;
        }
        if (typ == "QuadNode" || t == typeof(QuadNode)) return BuildQuad(node.AsArray());
        if (typ == "NaryNode" || t == typeof(NaryNode)) return BuildNary(node.AsArray());
        if (typ == "MultilevelNode" || t == typeof(MultilevelNode)) return BuildMultilevel(node.AsArray());
        if (typ == "Employee[]" || t == typeof(IList<Employee>) || t == typeof(List<Employee>))
            return BuildEmployees(node.AsArray());
        if (t == typeof(TreeLinkNode)) return BuildTree(node.AsArray(), v => new TreeLinkNode(v), (p, c) => p.left = c, (p, c) => p.right = c);
        if (t == typeof(RandomListNode))
        {
            var head = BuildRandomList(node.AsArray());
            foreach (var n in RandomListNodes(head)) ctx.Inputs.Add(n);
            return head;
        }
        if (t == typeof(GraphNode))
        {
            var g = BuildGraph(node.AsArray());
            foreach (var n in GraphNodes(g)) ctx.Inputs.Add(n);
            return g;
        }
        if (t == typeof(ListNode)) return BuildList(node.AsArray());
        if (t == typeof(TreeNode)) return BuildTree(node.AsArray());
        if (t == typeof(ListNode[])) return node.AsArray().Select(x => BuildList(x.AsArray())).ToArray();
        if (t == typeof(TreeNode[])) return node.AsArray().Select(x => BuildTree(x.AsArray())).ToArray();
        if (t == typeof(char) && node is JsonValue cv && cv.TryGetValue<string>(out var cs) && cs.Length == 1) return cs[0];
        return node == null ? null : JsonSerializer.Deserialize(node.ToJsonString(), t, Opts);
    }

    static JsonNode ToOut(object o, string typ, Ctx ctx)
    {
        switch (typ)
        {
            case "CycleList": return CycleListToArray(ctx.Cycle);
            case "ListNodeIndex":
                {
                    if (o == null) return JsonValue.Create(-1);
                    int i = ctx.Cycle == null ? -1 : ctx.Cycle.FindIndex(n => ReferenceEquals(n, o));
                    if (i < 0) throw new Exception("returned node is not a node of the input list");
                    return JsonValue.Create(i);
                }
            case "IntersectNode":
                if (o == null) return null;
                if (ReferenceEquals(o, ctx.Intersect)) return JsonValue.Create(((ListNode)o).val);
                throw new Exception("returned node is not the node shared by both input lists");
            case "TreeNodeRef":
                if (o == null) return null;
                if (!TreeNodes(ctx.Tree).Any(n => ReferenceEquals(n, o))) throw new Exception("returned node is not a node of the input tree");
                return JsonValue.Create(((TreeNode)o).val);
            case "ClonedNode": return ClonedNodeOut(o, ctx);
            case "ListAndNode": return ToOut(ctx.ListHead) ?? new JsonArray();
            case "NestedInteger": return NestedToJson((NestedInteger)o, 0);
            case "Ignored": return null;
            case "TreeLinkNode": return LinkTreeToArray((TreeLinkNode)o);
            case "QuadNode": return QuadToArray((QuadNode)o);
            case "NaryNode": return NaryToArray((NaryNode)o);
            case "MultilevelNode": return MultilevelToArray((MultilevelNode)o);
            case "RandomListNode":
                CheckDeepCopy(RandomListNodes((RandomListNode)o), ctx);
                return RandomListToArray((RandomListNode)o);
            case "GraphNode":
                CheckDeepCopy(GraphNodes((GraphNode)o), ctx);
                return GraphToArray((GraphNode)o);
            case "ListNode" when o == null:
            case "TreeNode" when o == null:
                return new JsonArray();
        }
        switch (o)
        {
            case TreeLinkNode tl: return LinkTreeToArray(tl);
            case RandomListNode rl:
                CheckDeepCopy(RandomListNodes(rl), ctx);
                return RandomListToArray(rl);
            case GraphNode gn:
                CheckDeepCopy(GraphNodes(gn), ctx);
                return GraphToArray(gn);
        }
        return ToOut(o);
    }

    static void CheckDeepCopy<T>(IEnumerable<T> nodes, Ctx ctx)
    {
        if (ctx == null) return;
        foreach (var n in nodes)
            if (ctx.Inputs.Contains(n)) throw new Exception("not a deep copy: the result reuses a node of the input");
    }

    static JsonNode ToOut(object o)
    {
        switch (o)
        {
            case null: return null;
            case ListNode l:
                {
                    var arr = new JsonArray();
                    int steps = 0;
                    for (var c = l; c != null; c = c.next)
                    {
                        arr.Add(c.val);
                        if (++steps > 1_000_000) throw new Exception("linked list too long (cycle?)");
                    }
                    return arr;
                }
            case TreeNode tr: return TreeToArray(tr);
            case TreeLinkNode tl: return LinkTreeToArray(tl);
            case QuadNode qn: return QuadToArray(qn);
            case NaryNode nn: return NaryToArray(nn);
            case MultilevelNode mn: return MultilevelToArray(mn);
            case RandomListNode rl: return RandomListToArray(rl);
            case GraphNode gn: return GraphToArray(gn);
            case NestedInteger ni: return NestedToJson(ni, 0);
            case Employee emp:
                {
                    var subs = new JsonArray();
                    foreach (var x in emp.subordinates ?? new List<int>()) subs.Add(x);
                    return new JsonArray(JsonValue.Create(emp.id), JsonValue.Create(emp.importance), subs);
                }
            case string s: return JsonValue.Create(s);
            case char ch: return JsonValue.Create(ch.ToString());
            case IDictionary: return JsonSerializer.SerializeToNode(o, Opts);
            case IEnumerable e:
                {
                    var arr = new JsonArray();
                    var et = e.GetType().IsArray ? e.GetType().GetElementType()
                        : e.GetType().IsGenericType ? e.GetType().GetGenericArguments()[0] : null;
                    // a null node inside a ListNode[] / TreeNode[] reads back as [], as in py/js/ts
                    bool nodeElems = et == typeof(ListNode) || et == typeof(TreeNode);
                    foreach (var x in e) arr.Add(x == null && nodeElems ? new JsonArray() : ToOut(x));
                    return arr;
                }
            default: return JsonSerializer.SerializeToNode(o, o.GetType(), Opts);
        }
    }

    static ListNode BuildList(JsonArray a)
    {
        var dummy = new ListNode();
        var cur = dummy;
        foreach (var v in a) { cur.next = new ListNode(v.GetValue<int>()); cur = cur.next; }
        return dummy.next;
    }

    static TreeNode BuildTree(JsonArray a) =>
        BuildTree(a, v => new TreeNode(v), (p, c) => p.left = c, (p, c) => p.right = c);

    static T BuildTree<T>(JsonArray a, Func<int, T> make, Action<T, T> setLeft, Action<T, T> setRight) where T : class
    {
        if (a.Count == 0 || a[0] == null) return null;
        var root = make(a[0].GetValue<int>());
        var q = new List<T> { root };
        int head = 0, i = 1;
        while (head < q.Count && i < a.Count)
        {
            var node = q[head++];
            if (i < a.Count && a[i] != null) { var c = make(a[i].GetValue<int>()); setLeft(node, c); q.Add(c); }
            i++;
            if (i < a.Count && a[i] != null) { var c = make(a[i].GetValue<int>()); setRight(node, c); q.Add(c); }
            i++;
        }
        return root;
    }

    const int Limit = 1_000_000;

    // LeetCode's output form for 116/117: each level read through next pointers, then "#".
    static JsonArray LinkTreeToArray(TreeLinkNode root)
    {
        var arr = new JsonArray();
        int steps = 0;
        for (var level = root; level != null;)
        {
            TreeLinkNode nxt = null;
            for (var cur = level; cur != null; cur = cur.next)
            {
                arr.Add(cur.val);
                nxt ??= cur.left ?? cur.right;
                if (++steps > Limit) throw new Exception("next pointers too long (cycle?)");
            }
            arr.Add("#");
            level = nxt;
        }
        return arr;
    }

    // [[val, randomIndex or null], ...] -> head of a list with random pointers.
    static RandomListNode BuildRandomList(JsonArray a)
    {
        var nodes = a.Select(p => new RandomListNode(p.AsArray()[0].GetValue<int>())).ToList();
        for (int i = 0; i < nodes.Count; i++)
        {
            if (i + 1 < nodes.Count) nodes[i].next = nodes[i + 1];
            var r = a[i].AsArray()[1];
            nodes[i].random = r == null ? null : nodes[r.GetValue<int>()];
        }
        return nodes.Count > 0 ? nodes[0] : null;
    }

    static List<RandomListNode> RandomListNodes(RandomListNode head)
    {
        var nodes = new List<RandomListNode>();
        for (var c = head; c != null; c = c.next)
        {
            nodes.Add(c);
            if (nodes.Count > Limit) throw new Exception("linked list too long (cycle?)");
        }
        return nodes;
    }

    static JsonArray RandomListToArray(RandomListNode head)
    {
        var nodes = RandomListNodes(head);
        var index = new Dictionary<RandomListNode, int>(ReferenceEqualityComparer.Instance);
        for (int i = 0; i < nodes.Count; i++) index[nodes[i]] = i;
        var arr = new JsonArray();
        foreach (var n in nodes)
        {
            JsonNode r = null;
            if (n.random != null)
            {
                if (!index.TryGetValue(n.random, out int ri)) throw new Exception("random pointer leaves the returned list");
                r = JsonValue.Create(ri);
            }
            arr.Add(new JsonArray(JsonValue.Create(n.val), r));
        }
        return arr;
    }

    // Adjacency list (node i+1 has neighbours adj[i]) -> node 1, or null for [].
    static GraphNode BuildGraph(JsonArray adj)
    {
        var nodes = Enumerable.Range(1, adj.Count).Select(v => new GraphNode(v)).ToList();
        for (int i = 0; i < adj.Count; i++)
            foreach (var v in adj[i].AsArray()) nodes[i].neighbors.Add(nodes[v.GetValue<int>() - 1]);
        return nodes.Count > 0 ? nodes[0] : null;
    }

    static List<GraphNode> GraphNodes(GraphNode node)
    {
        var order = new List<GraphNode>();
        if (node == null) return order;
        var seen = new HashSet<GraphNode>(ReferenceEqualityComparer.Instance) { node };
        order.Add(node);
        for (int h = 0; h < order.Count; h++)
        {
            foreach (var nb in order[h].neighbors)
                if (seen.Add(nb)) order.Add(nb);
            if (order.Count > Limit) throw new Exception("graph too large");
        }
        return order;
    }

    static JsonArray GraphToArray(GraphNode node)
    {
        var nodes = GraphNodes(node);
        var byVal = new Dictionary<int, GraphNode>();
        foreach (var n in nodes)
            if (!byVal.TryAdd(n.val, n)) throw new Exception("two graph nodes have value " + n.val);
        var arr = new JsonArray();
        for (int v = 1; v <= nodes.Count; v++)
        {
            if (!byVal.TryGetValue(v, out var n)) throw new Exception("graph values are not 1..n");
            var ns = new JsonArray();
            foreach (var nb in n.neighbors) ns.Add(nb.val);
            arr.Add(ns);
        }
        return arr;
    }

    // [values, pos] -> head and nodes: tail.next = nodes[pos] when pos >= 0.
    static (ListNode, List<ListNode>) BuildCycleList(JsonArray spec)
    {
        var nodes = spec[0].AsArray().Select(v => new ListNode(v.GetValue<int>())).ToList();
        for (int i = 0; i + 1 < nodes.Count; i++) nodes[i].next = nodes[i + 1];
        int pos = spec.Count > 1 && spec[1] != null ? spec[1].GetValue<int>() : -1;
        if (nodes.Count > 0 && pos >= 0) nodes[^1].next = nodes[pos];
        return (nodes.Count > 0 ? nodes[0] : null, nodes);
    }

    // LeetCode 160's input [intersectVal, listA, listB, skipA, skipB] -> two heads and their shared node.
    // listB's own first skipB nodes link to listA's node at skipA, so both lists share that tail by identity.
    static (ListNode, ListNode, ListNode) BuildIntersectLists(JsonArray spec)
    {
        int intersectVal = spec[0].GetValue<int>();
        var listA = spec[1].AsArray().Select(v => v.GetValue<int>()).ToList();
        var listB = spec[2].AsArray().Select(v => v.GetValue<int>()).ToList();
        int skipA = spec[3].GetValue<int>(), skipB = spec[4].GetValue<int>();
        var nodesA = listA.Select(v => new ListNode(v)).ToList();
        for (int i = 0; i + 1 < nodesA.Count; i++) nodesA[i].next = nodesA[i + 1];
        var shared = skipA >= 0 && skipA < nodesA.Count ? nodesA[skipA] : null;
        if (shared == null)
        {
            if (intersectVal != 0 || skipB != listB.Count)
                throw new Exception("IntersectLists: no shared tail needs intersectVal 0 and skipB == len(listB)");
        }
        else if (!listA.Skip(skipA).SequenceEqual(listB.Skip(skipB)) || listA[skipA] != intersectVal)
            throw new Exception("IntersectLists: listA[skipA:] and listB[skipB:] must be the same values, starting with intersectVal");
        var ownB = listB.Take(skipB).Select(v => new ListNode(v)).ToList();
        for (int i = 0; i + 1 < ownB.Count; i++) ownB[i].next = ownB[i + 1];
        ListNode headB = shared;
        if (ownB.Count > 0) { ownB[^1].next = shared; headB = ownB[0]; }
        return (nodesA.Count > 0 ? nodesA[0] : null, headB, shared);
    }

    // Every node of a tree, in level order.
    static List<TreeNode> TreeNodes(TreeNode root)
    {
        var order = new List<TreeNode>();
        if (root != null) order.Add(root);
        for (int h = 0; h < order.Count; h++)
        {
            if (order[h].left != null) order.Add(order[h].left);
            if (order[h].right != null) order.Add(order[h].right);
            if (order.Count > Limit) throw new Exception("tree too large (cycle?)");
        }
        return order;
    }

    // LeetCode 1379's input [tree, target] -> two separate trees built from the same level-order array,
    // the first node (level order) of the original whose value is target, the cloned tree's node at the
    // same level-order position, and that position.
    static (TreeNode, TreeNode, TreeNode, TreeNode, int) BuildClonedTree(JsonArray spec)
    {
        if (spec.Count != 2 || spec[0] is not JsonArray values) throw new Exception("ClonedTree: input must be [tree, target]");
        if (spec[1] == null) throw new Exception("ClonedTree: target must be the value of a node of the tree");
        int target = spec[1].GetValue<int>();
        var original = BuildTree(values);
        var cloned = BuildTree(values);
        var nodes = TreeNodes(original);
        int k = nodes.FindIndex(n => n.val == target);
        if (k < 0) throw new Exception($"ClonedTree: no node with value {target} in the tree");
        return (original, cloned, nodes[k], TreeNodes(cloned)[k], k);
    }

    // ClonedNode return (with a ClonedTree input): the cloned tree's node at the target's position, read
    // back as its value; any other node fails the case with a reason.
    static JsonNode ClonedNodeOut(object o, Ctx ctx)
    {
        if (!ctx.HasCloneTarget) throw new Exception("ClonedNode: the return type needs \"types\": {\"input\": \"ClonedTree\"}");
        if (o == null) return null;
        if (ReferenceEquals(o, ctx.CloneTarget)) return JsonValue.Create(((TreeNode)o).val);
        if (TreeNodes(ctx.Tree).Any(n => ReferenceEquals(n, o))) throw new Exception("returned a node of the original tree, not of the cloned tree");
        int i = TreeNodes(ctx.Clone).FindIndex(n => ReferenceEquals(n, o));
        if (i >= 0)
            throw new Exception($"returned the cloned tree's node at level-order position {i} (value {((TreeNode)o).val}), want position {ctx.CloneIndex}, where target is in the original");
        throw new Exception("returned node is not a node of the cloned tree");
    }

    // TreeNodeRef: the first node (level order) of the tree whose value is the given value; null stays null.
    static TreeNode FindTreeNode(TreeNode root, JsonNode value)
    {
        if (value == null) return null;
        int v = value.GetValue<int>();
        return TreeNodes(root).FirstOrDefault(n => n.val == v)
            ?? throw new Exception($"TreeNodeRef: no node with value {v} in the tree argument");
    }

    // LeetCode 237's input [values, nodeValue] -> head and the first node holding nodeValue.
    static (ListNode, ListNode) BuildListAndNode(JsonArray spec)
    {
        var head = BuildList(spec[0].AsArray());
        int target = spec[1].GetValue<int>();
        var cur = head;
        while (cur != null && cur.val != target) cur = cur.next;
        if (cur == null) throw new Exception($"ListAndNode: no node with value {target} in the list");
        return (head, cur);
    }

    // LeetCode 278's input [n, bad], with 1 <= bad <= n.
    static (int, int) CheckBadVersion(JsonArray spec)
    {
        int n = spec[0].GetValue<int>(), bad = spec[1].GetValue<int>();
        if (bad < 1 || bad > n) throw new Exception("BadVersion: bad must be in 1..n");
        return (n, bad);
    }

    // LeetCode 374's input [n, pick], with 1 <= pick <= n.
    static (int, int) CheckGuessGame(JsonArray spec)
    {
        int n = spec[0].GetValue<int>(), pick = spec[1].GetValue<int>();
        if (pick < 1 || pick > n) throw new Exception("GuessGame: pick must be in 1..n");
        return (n, pick);
    }

    // Plain JSON (an int, or a list nesting ints and lists) -> NestedInteger.
    static NestedInteger BuildNested(JsonNode node)
    {
        if (node is JsonArray arr)
        {
            var ni = new NestedInteger();
            foreach (var x in arr) ni.Add(BuildNested(x));
            return ni;
        }
        return new NestedInteger(node.GetValue<int>());
    }

    // NestedInteger -> plain JSON.
    static JsonNode NestedToJson(NestedInteger ni, int depth)
    {
        if (ni == null) return null;
        if (depth > 10000) throw new Exception("NestedInteger nested too deep (cycle?)");
        if (ni.IsInteger()) return JsonValue.Create(ni.GetInteger());
        var arr = new JsonArray();
        foreach (var x in ni.GetList() ?? new List<NestedInteger>()) arr.Add(NestedToJson(x, depth + 1));
        return arr;
    }

    // Most API calls (isBadVersion for 278, guess for 374) a binary search may make for n versions (generous: twice the bits, plus 2).
    static int BadVersionCallLimit(int n) => 2 * (32 - System.Numerics.BitOperations.LeadingZeroCount((uint)n)) + 2;

    // Read a CycleList argument back as [values, pos] from the nodes built for it.
    static JsonArray CycleListToArray(List<ListNode> nodes)
    {
        if (nodes == null || nodes.Count == 0) return new JsonArray(new JsonArray(), JsonValue.Create(-1));
        var tailNext = nodes[^1].next;
        var vals = new JsonArray();
        foreach (var n in nodes) vals.Add(n.val);
        return new JsonArray(vals, JsonValue.Create(nodes.FindIndex(n => ReferenceEquals(n, tailNext))));
    }

    // LeetCode's quad-tree form -> root: level order of [isLeaf, val] pairs (1/0), null for no node.
    // Every node, leaf or not, is followed in the queue by its four children, so a leaf takes four nulls.
    static QuadNode BuildQuad(JsonArray a)
    {
        if (a.Count == 0 || a[0] == null) return null;
        static QuadNode Make(JsonNode p) => new QuadNode(p.AsArray()[1].GetValue<int>() != 0, p.AsArray()[0].GetValue<int>() != 0);
        var root = Make(a[0]);
        var q = new List<QuadNode> { root };
        int head = 0, i = 1;
        while (head < q.Count && i < a.Count)
        {
            var node = q[head++];
            var kids = new QuadNode[4];
            for (int k = 0; k < 4; k++, i++)
            {
                if (i < a.Count && a[i] != null) { kids[k] = Make(a[i]); q.Add(kids[k]); }
            }
            node.topLeft = kids[0]; node.topRight = kids[1]; node.bottomLeft = kids[2]; node.bottomRight = kids[3];
        }
        return root;
    }

    // Quad tree -> LeetCode's form [[isLeaf, val], ...], null for a missing child, trailing nulls removed.
    // An internal node's val may be anything on LeetCode, so it always reads back as [0, 1].
    static JsonArray QuadToArray(QuadNode root)
    {
        var items = new List<JsonNode>();
        var q = new List<QuadNode> { root };
        for (int h = 0; h < q.Count; h++)
        {
            var n = q[h];
            if (n == null) { items.Add(null); continue; }
            items.Add(n.isLeaf ? new JsonArray(1, n.val ? 1 : 0) : new JsonArray(0, 1));
            q.Add(n.topLeft); q.Add(n.topRight); q.Add(n.bottomLeft); q.Add(n.bottomRight);
            if (q.Count > Limit) throw new Exception("quad tree too large (cycle?)");
        }
        while (items.Count > 0 && items[^1] == null) items.RemoveAt(items.Count - 1);
        return new JsonArray(items.ToArray());
    }

    // LeetCode's N-ary tree form -> root: the root value, null, then each node's children (level order)
    // followed by a null, e.g. [1, null, 3, 2, 4, null, 5, 6].
    // LeetCode 690's form [[id, importance, [subordinate ids]], ...] -> list of Employee.
    static List<Employee> BuildEmployees(JsonArray a)
    {
        var list = new List<Employee>();
        foreach (var row in a)
        {
            if (row is not JsonArray r || r.Count != 3 || r[2] is not JsonArray subs)
                throw new Exception("Employee[]: each item must be [id, importance, [subordinate ids]]");
            list.Add(new Employee(r[0].GetValue<int>(), r[1].GetValue<int>(), subs.Select(x => x.GetValue<int>()).ToList()));
        }
        return list;
    }

    static NaryNode BuildNary(JsonArray a)
    {
        if (a.Count == 0 || a[0] == null) return null;
        var root = new NaryNode(a[0].GetValue<int>());
        var q = new List<NaryNode> { root };
        int head = 0, i = 2; // skip the root and the null after it
        while (i < a.Count)
        {
            if (head >= q.Count) throw new Exception("NaryNode: more child groups than nodes");
            var node = q[head++];
            for (; i < a.Count && a[i] != null; i++)
            {
                var child = new NaryNode(a[i].GetValue<int>());
                node.children.Add(child);
                q.Add(child);
            }
            i++; // the null that ends this node's group
        }
        return root;
    }

    // N-ary tree -> LeetCode's form (see BuildNary), trailing nulls removed; null -> [].
    static JsonArray NaryToArray(NaryNode root)
    {
        if (root == null) return new JsonArray();
        var items = new List<JsonNode> { JsonValue.Create(root.val), null };
        var q = new List<NaryNode> { root };
        for (int h = 0; h < q.Count; h++)
        {
            foreach (var c in q[h].children ?? new List<NaryNode>()) { items.Add(JsonValue.Create(c.val)); q.Add(c); }
            items.Add(null);
            if (q.Count > Limit) throw new Exception("N-ary tree too large (cycle?)");
        }
        while (items.Count > 0 && items[^1] == null) items.RemoveAt(items.Count - 1);
        return new JsonArray(items.ToArray());
    }

    // LeetCode 430's form -> head. The first level's values end with a null; each later level starts with
    // k nulls (its parent is node k of the level read just before), then its values and a null.
    static MultilevelNode BuildMultilevel(JsonArray a)
    {
        int i = 0;
        List<MultilevelNode> ReadLevel()
        {
            var nodes = new List<MultilevelNode>();
            for (; i < a.Count && a[i] != null; i++)
            {
                var node = new MultilevelNode(a[i].GetValue<int>());
                if (nodes.Count > 0) { nodes[^1].next = node; node.prev = nodes[^1]; }
                nodes.Add(node);
            }
            i++; // skip the null that ends the level
            return nodes;
        }
        var level = ReadLevel();
        var head = level.Count > 0 ? level[0] : null;
        while (i < a.Count)
        {
            int k = 0;
            for (; i < a.Count && a[i] == null; i++) k++;
            if (i >= a.Count) break;
            if (k >= level.Count) throw new Exception($"MultilevelNode: a child level hangs off node {k} of a level of {level.Count} nodes");
            var parent = level[k];
            level = ReadLevel();
            parent.child = level[0];
        }
        return head;
    }

    // A flat multilevel list (LeetCode 430's result) -> its values through next. Every node's prev must be
    // the node before it (null for the head) and every child must be null.
    static JsonArray MultilevelToArray(MultilevelNode head)
    {
        var arr = new JsonArray();
        MultilevelNode prev = null;
        for (var node = head; node != null; prev = node, node = node.next)
        {
            if (!ReferenceEquals(node.prev, prev))
                throw new Exception($"prev pointer of node {arr.Count} (value {node.val}) is not the node before it");
            if (node.child != null) throw new Exception($"child pointer of node {arr.Count} (value {node.val}) is not null");
            arr.Add(node.val);
            if (arr.Count > Limit) throw new Exception("linked list too long (cycle?)");
        }
        return arr;
    }

    static JsonArray TreeToArray(TreeNode root)
    {
        var vals = new List<int?>();
        var q = new List<TreeNode> { root };
        for (int h = 0; h < q.Count; h++)
        {
            var n = q[h];
            if (n == null) { vals.Add(null); continue; }
            vals.Add(n.val);
            q.Add(n.left);
            q.Add(n.right);
        }
        while (vals.Count > 0 && vals[^1] == null) vals.RemoveAt(vals.Count - 1);
        var arr = new JsonArray();
        foreach (var v in vals) arr.Add(v.HasValue ? JsonValue.Create(v.Value) : null);
        return arr;
    }
}
