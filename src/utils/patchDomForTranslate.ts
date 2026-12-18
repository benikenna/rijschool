/**
 * Prevents React from throwing NotFoundError (removeChild / insertBefore)
 * when Google Translate wraps text nodes in <font> elements.
 * See: https://github.com/facebook/react/issues/11538
 */
export function patchDomForTranslate() {
    if (typeof Node !== "function" || !Node.prototype) return;

    const originalRemoveChild = Node.prototype.removeChild;
    Node.prototype.removeChild = function <T extends Node>(child: T): T {
        if (child.parentNode !== this) {
            if (child.parentNode) {
                child.parentNode.removeChild(child);
            }
            return child;
        }
        return originalRemoveChild.call(this, child) as T;
    };

    const originalInsertBefore = Node.prototype.insertBefore;
    Node.prototype.insertBefore = function <T extends Node>(
        newNode: T,
        referenceNode: Node | null
    ): T {
        if (referenceNode && referenceNode.parentNode !== this) {
            if (referenceNode.parentNode) {
                return referenceNode.parentNode.insertBefore(
                    newNode,
                    referenceNode
                ) as T;
            }
            return this.appendChild(newNode) as T;
        }
        return originalInsertBefore.call(this, newNode, referenceNode) as T;
    };
}
