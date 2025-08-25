import { useState } from 'react';
import { Graph } from '../classes/Graph';

export const useGraphTraversal = () => {
  const [graph] = useState(new Graph());
  const [forceUpdate, setForceUpdate] = useState(0);

  const visitNode = (node: string) => {
    graph.visitNode(node);
    setForceUpdate(prev => prev + 1);
  };

  const initialize = (startNode: string) => {
    graph.reset(startNode);
    setForceUpdate(prev => prev + 1);
  };

  return {
    currentNode: graph.currentNode,
    visited: Array.from(graph.visited),
    totalCost: graph.totalCost,
    history: graph.history,
    adjacentNodes: graph.getAdjacentNodes(graph.currentNode),
    getEdgeCost: (node: string) => graph.getEdgeCost(graph.currentNode, node),
    visitNode,
    initialize
  };
};