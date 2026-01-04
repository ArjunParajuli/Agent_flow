// inputNode.js
// Input node component

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const config = {
    title: '📥 Input',
    handles: [{ type: 'source', id: 'value' }],
    content: (
      <div>
        <label className="node-label">
          Name:
          <input
            type="text"
            className="node-input"
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
          />
        </label>
        <label className="node-label" style={{ marginTop: '8px', display: 'block' }}>
          Type:
          <select
            className="node-select"
            value={inputType}
            onChange={(e) => setInputType(e.target.value)}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    ),
  };

  return <BaseNode id={id} data={data} config={config} />;
};