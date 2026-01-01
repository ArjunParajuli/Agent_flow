import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const config = {
    title: 'LLM',
    handles: [
      { type: 'target', id: 'system', style: { top: '33%' } },
      { type: 'target', id: 'prompt', style: { top: '66%' } },
      { type: 'source', id: 'response' }
    ],
    content: <span>This is a LLM.</span>
  };

  return <BaseNode id={id} data={data} config={config} />;
};