class LockingTree {
  /**
   * @param {number[]} parent
   */
  constructor(parent) {
    this.parent = parent;
    this.locked = new Array(parent.length).fill(0); // user id holding the lock, 0 when free
    this.children = parent.map(() => []);
    for (let node = 1; node < parent.length; node++) this.children[parent[node]].push(node);
  }

  lock(num, user) {
    if (this.locked[num] !== 0) return false;
    this.locked[num] = user;
    return true;
  }

  unlock(num, user) {
    if (this.locked[num] !== user) return false;
    this.locked[num] = 0;
    return true;
  }

  upgrade(num, user) {
    if (this.locked[num] !== 0) return false;
    for (let p = this.parent[num]; p !== -1; p = this.parent[p]) {
      if (this.locked[p] !== 0) return false;
    }
    // unlock every locked descendant; remember whether there was one
    let found = false;
    const stack = [...this.children[num]];
    while (stack.length > 0) {
      const node = stack.pop();
      if (this.locked[node] !== 0) {
        this.locked[node] = 0;
        found = true;
      }
      for (const child of this.children[node]) stack.push(child);
    }
    if (!found) return false;
    this.locked[num] = user;
    return true;
  }
}

module.exports = { LockingTree };
