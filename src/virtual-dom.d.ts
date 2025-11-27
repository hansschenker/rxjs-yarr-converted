declare module 'virtual-dom' {
  export interface VNode {
    tagName?: string;
    properties?: any;
    children?: Array<VNode | string>;
    key?: string | number;
    namespace?: string;
    count?: number;
    hasWidgets?: boolean;
    hasThunks?: boolean;
    hooks?: any;
    descendantHooks?: any;
  }

  export interface VText {
    text: string;
  }

  export function h(
    tagName: string,
    properties?: any,
    children?: Array<VNode | VText | string> | string
  ): VNode;
}

declare module 'virtual-dom/create-element' {
  import { VNode } from 'virtual-dom';
  
  function createElement(vnode: VNode): Node;
  export default createElement;
}

declare module 'virtual-dom/diff' {
  import { VNode } from 'virtual-dom';
  
  interface Patch {
    type: number;
    vNode?: VNode;
    patch?: any;
  }
  
  function diff(left: VNode, right: VNode): Patch[];
  export default diff;
}

declare module 'virtual-dom/patch' {
  interface Patch {
    type: number;
    vNode?: any;
    patch?: any;
  }
  
  function patch(rootNode: Node, patches: Patch[]): Node;
  export default patch;
}