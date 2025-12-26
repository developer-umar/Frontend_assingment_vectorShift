// textNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');

  return (
    <BaseNode
      title="Text"
      outputs={[{ id: `${id}-output` }]}
    >
      <label>
        Text:
        <input value={text} onChange={(e) => setText(e.target.value)} />
      </label>
    </BaseNode>
  );
};
