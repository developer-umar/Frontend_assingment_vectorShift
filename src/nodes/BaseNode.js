import { Handle, Position } from 'reactflow';

export const BaseNode = ({
  title,
  inputs = [],
  outputs = [],
  children,
  style={}             //added style for auto resize 
}) => {
  return (
    <div
      style={{
        width: 200,
        minHeight: 80,
        border: '1px solid black',
        padding: '8px',
        borderRadius: '6px',
        background: '#fff',
        ...style
      }}
    >
      {/* input nodee handles  */}
      {inputs.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{ top: `${(index + 1) * (100 / (inputs.length + 1))}%` }}
        />
      ))}

      {/* header  */}
      <div style={{ fontWeight: 'bold', marginBottom: '6px' }}>
        {title}
      </div>

     {/* content */}
      <div>
        {children}
      </div>

      {/* output handles  */}
      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{ top: `${(index + 1) * (100 / (outputs.length + 1))}%` }}
        />
      ))}
    </div>
  );
};
