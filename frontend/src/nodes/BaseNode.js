// BaseNode.js
import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, data, config }) => {
  const {
    title,
    handles = [],
    content,
    style = {},
  } = config;

  return (
    <div style={{
      width: style.width || 200,
      height: style.height || 80,
      border: '1px solid black',
      ...style
    }}>
      {/* Render input handles (left side) */}
      {handles
        .filter(h => h.type === 'target')
        .map((handle, idx) => (
          <Handle
            key={`${id}-${handle.id}`}
            type="target"
            position={Position.Left}
            id={`${id}-${handle.id}`}
            style={handle.style || {}}
          />
        ))}

      {/* Title */}
      <div>
        <span>{title}</span>
      </div>

      {/* Main content - can be any React element */}
      <div>
        {typeof content === 'function' ? content({ id, data }) : content}
      </div>

      {/* Render output handles (right side) */}
      {handles
        .filter(h => h.type === 'source')
        .map((handle, idx) => (
          <Handle
            key={`${id}-${handle.id}`}
            type="source"
            position={Position.Right}
            id={`${id}-${handle.id}`}
            style={handle.style || {}}
          />
        ))}
    </div>
  );
};