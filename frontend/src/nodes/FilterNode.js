// FilterNode.js
// Filter node component

import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [filterType, setFilterType] = useState(data?.filterType || 'contains');
  const [filterValue, setFilterValue] = useState(data?.filterValue || '');

  const config = {
    title: '🔍 Filter',
    handles: [
      { type: 'target', id: 'input' },
      { type: 'source', id: 'passed', top: '40%' },
      { type: 'source', id: 'failed', top: '75%' }
    ],
    content: (
      <div>
        <select
          className="node-select"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="contains">Contains</option>
          <option value="equals">Equals</option>
          <option value="greater">Greater Than</option>
        </select>
        <input
          type="text"
          className="node-input"
          value={filterValue}
          onChange={(e) => setFilterValue(e.target.value)}
          placeholder="Value..."
          style={{ marginTop: '8px' }}
        />
      </div>
    ),
  };

  return <BaseNode id={id} data={data} config={config} />;
};