// llmNode.js
// LLM node component

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const config = {
    title: '🤖 LLM',
    handles: [
      { type: 'target', id: 'system', top: '33%' },
      { type: 'target', id: 'prompt', top: '66%' },
      { type: 'source', id: 'response' },
    ],
    content: (
      <div>
        <div className="node-label">This is a LLM node.</div>
        <div style={{ marginTop: '8px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <div>• system → System prompt</div>
          <div>• prompt → User prompt</div>
          <div>• response → LLM output</div>
        </div>
      </div>
    ),
  };

  return <BaseNode id={id} data={data} config={config} />;
};