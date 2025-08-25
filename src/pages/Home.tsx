import { useGraphTraversal } from "../hooks/useGraphTraversal";


const Home = () => {
      const {
    currentNode,
    visited,
    totalCost,
    adjacentNodes,
    getEdgeCost,
    visitNode,
    initialize
  } = useGraphTraversal();

    return (
    <div>
      <h1>Grafos</h1>
      
      <div>
        <button onClick={() => initialize('a')}>Reiniciar</button>
      </div>

      <div>
        <p><strong>Nodo actual:</strong> {currentNode}</p>
        <p><strong>Visitados:</strong> {visited.join(', ')}</p>
        <p><strong>Costo total:</strong> {totalCost}</p>
      </div>

      <div>
        <h3>Nodos adyacentes:</h3>
        {adjacentNodes.map(node => (
          <button key={node} onClick={() => visitNode(node)}>
            Ir a {node} (Costo: {getEdgeCost(node)})
          </button>
        ))}
      </div>
    </div>
  );
}
export default Home;