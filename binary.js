class Node {
  constructor(data, left, right) {
    this.data = data;
    this.right = right;
    this.left = left;
  }
}
class Tree {
  constructor(array) {
    this.array = array;
    this.root = this.buildTree(array);
  }

  buildTree(array) {
    const sortedArr = array.sort((a, b) => a - b);
    const newArr = sortedArr.filter((item, index) => {
      return sortedArr.indexOf(item) === index;
    });

    function buildNodes(array, start, end) {
      if (start > end) {
        return null;
      } else {
        const mid = Math.floor((start + end) / 2);
        const actualTree = new Node(
          newArr[mid],
          buildNodes(array, start, mid - 1),
          buildNodes(array, mid + 1, end),
        );
        return actualTree;
      }
    }
    return buildNodes(newArr, 0, newArr.length - 1);
  }
  includes(value) {
    function search(node) {
      if (node === null) {
        return false;
      }
      if (node.data === value) {
        return true;
      }
      if (value < node.data) {
        return search(node.left);
      } else {
        return search(node.right);
      }
    }
    search(this.root);
  }
  insert(value) {
    const exists = this.includes(value);
    if (exists == true) {
      return;
    }
    function add(node) {
      if (value < node.data) {
        if (node.left == null) {
          node.left = new Node(value, null, null);
        } else {
          return add(node.left);
        }
      } else {
        if (node.right == null) {
          node.right = new Node(value, null, null);
        } else {
          return add(node.right);
        }
      }
    }
    add(this.root);
  }
  deleteItem(value) {
    const exists = this.includes(value);
    if (exists == false) {
      return;
    } else {
      function remove(node) {
        if (node.data === value) {
          if (node.left == null && node.right == null) {
            return null;
          }
          if (node.left && node.right) {
            let successor = node.right;
            while (successor.left !== null) {
              successor = successor.left;
            }
            node.data = successor.data;
            node.right = remove(node.right);
            return node;
          } else {
            if (node.right) {
              return node.right;
            } else {
              return node.left;
            }
          }
        }
        if (value < node.data) {
          return (node.left = remove(node.left));
        } else {
          return (node.right = remove(node.right));
        }
      }
      remove(this.root);
    }
  }
  levelOrderForEach(callback) {
    if (callback === undefined) {
      throw new Error("Callback is required");
    } else {
      let queue = [];
      queue.push(this.root);
      while (queue.length > 0) {
        let current = queue.shift();
        callback(current.data);
        if (current.left) {
          queue.push(current.left);
        }
        if (current.right) {
          queue.push(current.right);
        }
      }
    }
  }
  inOrderForEach(callback) {
    //left,root,right
    if (callback == undefined) {
      throw new Error("Callback is required");
    } else {
      function inOrder(node) {
        if (node == null) {
          return;
        } else {
          inOrder(node.left);
          callback(node.data);
          inOrder(node.right);
        }
      }
      inOrder(this.root);
    }
  }
  preOrderForEach(callback) {
    if (callback == undefined) {
      throw new Error("Callback is required");
    } else {
      function preOrder(node) {
        if (node == null) {
          return;
        } else {
          callback(node.data);
          preOrder(node.left);
          preOrder(node.right);
        }
      }
      preOrder(this.root);
    }
  }
  postOrderForEach(callback) {
    if (callback == undefined) {
      throw new Error("Callback is required");
    } else {
      function postOrder(node) {
        if (node == null) {
          return;
        } else {
          postOrder(node.left);
          postOrder(node.right);
          callback(node.data);
        }
      }
      postOrder(this.root);
    }
  }
  height(value) {
    const exists = this.includes(value);
    if (exists == false) {
      return undefined;
    } else {
      function navigate(node) {
        if (node.data > value) {
          return navigate(node.left);
        }
        if (node.data < value) {
          return navigate(node.right);
        }
        if (node.data == value) {
          return getHeight(node);
        }
      }

      function getHeight(node) {
        if (node == null) {
          return -1;
        } else {
          return 1 + Math.max(getHeight(node.left), getHeight(node.right));
        }
      }
      return navigate(this.root);
    }
  }
  depth(value) {
    const exists = this.includes(value);
    if (exists == false) {
      return undefined;
    } else {
      let counter = 0;
      function navigate(node) {
        if (node.data > value) {
          counter++;
          return navigate(node.left);
        }
        if (node.data < value) {
          counter++;
          return navigate(node.right);
        }
        if (node.data == value) {
          return counter;
        }
      }
      return navigate(this.root);
    }
  }
  isBalanced() {
    function balance(node) {
      let left = 0;
      let right = 0;
      function getHeight(node) {
        if (node == null) {
          return -1;
        } else {
          return 1 + Math.max(getHeight(node.left), getHeight(node.right));
        }
      }
      if (node == null) {
        return true;
      }
      left = getHeight(node.left);
      balance(node.left);

      right = getHeight(node.right);
      balance(node.right);

      const diff = left - right;
      return Math.abs(diff) <= 1 && balance(node.left) && balance(node.right);
    }
    return balance(this.root);
  }
  rebalance() {
    let array = [];
    this.inOrderForEach((val) => array.push(val));
    return new Tree(array);
  }
}
export default Tree;
