import { useState } from 'react';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [filterType, setFilterType] = useState(data?.filterType || 'contains');
  const [filterValue, setFilterValue] = useState(data?.filterValue || '');

  const config = {
    title: 'Filter',
    handles: [
      { type: 'target', id: 'input' },
      { type: 'source', id: 'passed' },
      { type: 'source', id: 'failed', style: { top: '75%' } }
    ],
    content: (
      <>
        <label>
          Type:
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="contains">Contains</option>
            <option value="equals">Equals</option>
            <option value="greater">Greater Than</option>
          </select>
        </label>
        <label>
          Value:
          <input 
            type="text" 
            value={filterValue} 
            onChange={(e) => setFilterValue(e.target.value)} 
          />
        </label>
      </>
    ),
    style: { height: 100 }
  };

  return <BaseNode id={id} data={data} config={config} />;
};