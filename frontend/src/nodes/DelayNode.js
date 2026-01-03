import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const DelayNode = ({ id, data }) => {
  const [delayTime, setDelayTime] = useState(data?.delayTime || '1000');

  const config = {
    title: 'Delay',
    handles: [
      { type: 'target', id: 'input' },
      { type: 'source', id: 'output' }
    ],
    content: (
      <label>
        Delay (ms):
        <input 
          type="number" 
          value={delayTime} 
          onChange={(e) => setDelayTime(e.target.value)} 
        />
      </label>
    )
  };

  return <BaseNode id={id} data={data} config={config} />;
};