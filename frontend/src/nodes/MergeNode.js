import { BaseNode } from './BaseNode';

export const MergeNode = ({ id, data }) => {
  const config = {
    title: 'Merge',
    handles: [
      { type: 'target', id: 'input1', style: { top: '25%' } },
      { type: 'target', id: 'input2', style: { top: '50%' } },
      { type: 'target', id: 'input3', style: { top: '75%' } },
      { type: 'source', id: 'output' }
    ],
    content: <span>Combines multiple inputs</span>,
    style: { height: 100 }
  };

  return <BaseNode id={id} data={data} config={config} />;
};