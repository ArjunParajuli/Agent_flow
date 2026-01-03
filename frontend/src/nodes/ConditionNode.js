import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'if > 0');

  const config = {
    title: 'Condition',
    handles: [
      { type: 'target', id: 'input' },
      { type: 'source', id: 'true', style: { top: '40%' } },
      { type: 'source', id: 'false', style: { top: '60%' } }
    ],
    content: (
      <label>
        Condition:
        <input 
          type="text" 
          value={condition} 
          onChange={(e) => setCondition(e.target.value)} 
          placeholder="if > 0"
        />
      </label>
    ),
    style: { height: 100 }
  };

  return <BaseNode id={id} data={data} config={config} />;
};