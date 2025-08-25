export class Graph {
  public edges: Array<{ from: string; to: string; cost: number }>;
  public currentNode: string;
  public visited: Set<string>;
  public totalCost: number;
  public history: Array<{ node: string; cost: number }>;

  constructor() {
    this.edges = [
      { from: 'a', to: 'b', cost: 1 },
      { from: 'a', to: 'c', cost: 1 },
      { from: 'a', to: 'd', cost: 1 },
      { from: 'b', to: 'c', cost: 1 },
      { from: 'b', to: 'd', cost: 1 },
      { from: 'b', to: 'e', cost: 1 },
      { from: 'd', to: 'e', cost: 1 },
      { from: 'e', to: 'f', cost: 1 }
    ];
    this.currentNode = 'a';
    this.visited = new Set(['a']);
    this.totalCost = 0;
    this.history = [{ node: 'a', cost: 0 }];
  }

  getAdjacentNodes(node: string): string[] {
    const adjacent: string[] = [];
    for (const edge of this.edges) {
      if (edge.from === node && !adjacent.includes(edge.to)) {
        adjacent.push(edge.to);
      }
      if (edge.to === node && !adjacent.includes(edge.from)) {
        adjacent.push(edge.from);
      }
    }
    return adjacent;
  }

  getEdgeCost(from: string, to: string): number {
    const edge = this.edges.find(e =>
      (e.from === from && e.to === to) || (e.from === to && e.to === from)
    );
    return edge ? edge.cost : 0;
  }

  visitNode(node: string): void {
    if (node === this.currentNode) return;

    const edgeCost = this.getEdgeCost(this.currentNode, node);

    const unvisitedEdges = this.getUnvisitedEdges(this.currentNode);
    const unvisitedCostSum = unvisitedEdges.reduce((sum, e) => sum + e.cost, 0);

    const costIncrease = 2 * unvisitedCostSum;

    this.edges = this.edges.map(edge =>
      edge.from === node || edge.to === node
        ? { ...edge, cost: edge.cost + costIncrease }
        : edge
    );

    this.currentNode = node;
    this.visited.add(node);
    this.totalCost += edgeCost;
    this.history.push({ node, cost: edgeCost });
  }

  private getUnvisitedEdges(node: string) {
    return this.edges.filter(edge =>
      (edge.from === node && !this.visited.has(edge.to)) ||
      (edge.to === node && !this.visited.has(edge.from))
    );
  }


  reset(startNode: string = 'a'): void {
    this.edges = [
      { from: 'a', to: 'b', cost: 1 },
      { from: 'a', to: 'c', cost: 1 },
      { from: 'a', to: 'd', cost: 1 },
      { from: 'b', to: 'c', cost: 1 },
      { from: 'b', to: 'd', cost: 1 },
      { from: 'b', to: 'e', cost: 1 },
      { from: 'd', to: 'e', cost: 1 },
      { from: 'e', to: 'f', cost: 1 }
    ];
    this.currentNode = startNode;
    this.visited = new Set([startNode]);
    this.totalCost = 0;
    this.history = [{ node: startNode, cost: 0 }];
  }
}