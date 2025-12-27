// submit.js (FINAL FIXED VERSION)

import { useStore } from './store';

export const SubmitButton = () => {
  const { nodes, edges } = useStore();

  const handleSubmit = async () => {
    try {
      //  sanitize data for backend
      const payload = {
        nodes: nodes.map((n) => ({ id: n.id })),
        edges: edges.map((e) => ({
          source: e.source,
          target: e.target,
        })),
      };

      const res = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      alert(
        `Pipeline Parsed \n\n` +
        `Nodes: ${data.num_nodes}\n` +
        `Edges: ${data.num_edges}\n` +
        `Is DAG: ${data.is_dag ? 'Yes' : 'No'}`
      );
    } catch (err) {
      console.error(err);
      alert('Failed to parse pipeline');
    }
  };

  return (
    <div className="submit-wrapper">
      <button className="submit-button" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};
