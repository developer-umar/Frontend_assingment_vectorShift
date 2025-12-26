// Its an example that how I can  we add multiple nodes 

import { BaseNode } from './BaseNode';

export const ConstantNode = ({ id }) => (
  <BaseNode
    title="Constant"
    outputs={[{ id: `${id}-out` }]}
  >
    <span>Constant Value</span>
  </BaseNode>
);
