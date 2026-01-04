// toolbar.js
// Node palette toolbar with draggable nodes

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {
  return (
    <div className="toolbar">
      <h2 className="toolbar-title">
        🎨 Node Palette
      </h2>
      <div className="toolbar-nodes">
        <DraggableNode type='customInput' label='Input' emoji='📥' />
        <DraggableNode type='llm' label='LLM' emoji='🤖' />
        <DraggableNode type='customOutput' label='Output' emoji='📤' />
        <DraggableNode type='text' label='Text' emoji='📝' />
        <DraggableNode type='filter' label='Filter' emoji='🔍' />
        <DraggableNode type='transform' label='Transform' emoji='⚡' />
        <DraggableNode type='merge' label='Merge' emoji='🔗' />
        <DraggableNode type='delay' label='Delay' emoji='⏱️' />
        <DraggableNode type='condition' label='Condition' emoji='🔀' />
      </div>
    </div>
  );
};