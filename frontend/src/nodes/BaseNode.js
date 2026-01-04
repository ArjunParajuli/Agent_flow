// BaseNode.js
// Base node component for all flow nodes

import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, data, config }) => {
  const {
    title,
    handles = [],
    content,
    accentColor,
  } = config;

  // Generate dynamic accent style
  const accentStyle = accentColor ? {
    '--node-accent': accentColor,
  } : {};

  return (
    <div className="flow-node" style={accentStyle}>
      {handles
        .filter(h => h.type === 'target')
        .map((handle, index) => (
          <Handle
            key={`${id}-${handle.id}`}
            type="target"
            position={Position.Left}
            id={`${id}-${handle.id}`}
            style={{ top: handle.top || `${50 + index * 20}%` }}
          />
        ))}

      <div className="flow-node-title">{title}</div>

      <div className="flow-node-content">
        {typeof content === 'function' ? content({ id, data }) : content}
      </div>

      {handles
        .filter(h => h.type === 'source')
        .map((handle, index) => (
          <Handle
            key={`${id}-${handle.id}`}
            type="source"
            position={Position.Right}
            id={`${id}-${handle.id}`}
            style={{ top: handle.top || `${50 + index * 20}%` }}
          />
        ))}
    </div>
  );
};