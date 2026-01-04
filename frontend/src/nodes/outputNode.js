// outputNode.js
// Output node component

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const config = {
    title: '📤 Output',
    handles: [{ type: 'target', id: 'value' }],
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
            value={outputType}
            onChange={(e) => setOutputType(e.target.value)}
          >
            <option value="Text">Text</option>
            <option value="Image">Image</option>
          </select>
        </label>
      </div>
    ),
  };

  return <BaseNode id={id} data={data} config={config} />;
};