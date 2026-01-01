import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');

  const config = {
    title: 'Text',
    handles: [
      { type: 'source', id: 'output' }
    ],
    content: (
      <label>
        Text:
        <input 
          type="text" 
          value={currText} 
          onChange={(e) => setCurrText(e.target.value)} 
        />
      </label>
    )
  };

  return <BaseNode id={id} data={data} config={config} />;
};