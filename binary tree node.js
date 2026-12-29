

//You are given the root of a binary search tree (BST), where the values of exactly two nodes of the tree were swapped by mistake. Recover the tree without changing its structure. 



/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {void} Do not return anything, modify root in-place instead.
 */
function recoverTree(root) {
  let first = null, second = null, prev = null;

  // In-order traversal, detect the two out-of-order nodes
  function inorder(node) {
    if (!node) return;
    inorder(node.left);

    if (prev && prev.val > node.val) {
      if (!first) first = prev;   // first violation
      second = node;              // second violation
    }
    prev = node;

    inorder(node.right);
  }

  inorder(root);
  [first.val, second.val] = [second.val, first.val]; // swap values
}
