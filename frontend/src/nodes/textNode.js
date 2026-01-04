// textNode.js
// Text node component with dynamic sizing and variable handles

import { useState, useMemo, useRef, useEffect } from 'react';
import { Handle, Position } from 'reactflow';

// Parse text to extract valid JavaScript variable names in {{ }}
const extractVariables = (text) => {
  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const variables = [];
  let match;

  while ((match = regex.exec(text)) !== null) {
    const varName = match[1];
    // Avoid duplicates
    if (!variables.includes(varName)) {
      variables.push(varName);
    }
  }

  return variables;
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);
  const [dimensions, setDimensions] = useState({ width: 220, height: 80 });

  // Extract variables from text
  const variables = useMemo(() => extractVariables(currText), [currText]);

  // Calculate dimensions based on text content
  useEffect(() => {
    if (textareaRef.current) {
      const textarea = textareaRef.current;

      // Reset height to measure scrollHeight
      textarea.style.height = 'auto';
      const scrollHeight = textarea.scrollHeight;

      // Calculate width based on longest line
      const lines = currText.split('\n');
      const longestLine = lines.reduce((a, b) => a.length > b.length ? a : b, '');
      const charWidth = 8; // Approximate character width in monospace
      const minWidth = 220;
      const maxWidth = 400;
      const calculatedWidth = Math.min(maxWidth, Math.max(minWidth, longestLine.length * charWidth + 40));

      // Calculate height
      const minHeight = 60;
      const maxHeight = 300;
      const calculatedHeight = Math.min(maxHeight, Math.max(minHeight, scrollHeight));

      setDimensions({
        width: calculatedWidth,
        height: calculatedHeight
      });
    }
  }, [currText]);

  // Calculate handle positions for variables
  const getHandlePosition = (index, total) => {
    if (total === 1) return 50;
    const spacing = 60 / (total + 1);
    return 20 + spacing * (index + 1);
  };

  return (
    <div
      className="flow-node"
      style={{
        minWidth: dimensions.width,
        minHeight: dimensions.height + 60, // Add space for title
      }}
    >
      {/* Variable handles on the left */}
      {variables.map((varName, index) => (
        <Handle
          key={`${id}-var-${varName}`}
          type="target"
          position={Position.Left}
          id={`${id}-${varName}`}
          style={{ top: `${getHandlePosition(index, variables.length)}%` }}
        >
          <span
            style={{
              position: 'absolute',
              left: '16px',
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: '0.65rem',
              fontWeight: '600',
              color: 'var(--text-muted)',
              whiteSpace: 'nowrap',
              pointerEvents: 'none'
            }}
          >
            {varName}
          </span>
        </Handle>
      ))}

      <div className="flow-node-title">📝 Text</div>

      <div className="flow-node-content">
        <textarea
          ref={textareaRef}
          className="node-input"
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          placeholder="Enter text with {{variables}}..."
          style={{
            fontFamily: 'var(--font-mono)',
            resize: 'none',
            minHeight: `${dimensions.height}px`,
            lineHeight: '1.5',
          }}
          rows={1}
        />
        {variables.length > 0 && (
          <div style={{
            marginTop: '8px',
            fontSize: '0.7rem',
            color: 'var(--text-muted)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4px'
          }}>
            {variables.map(v => (
              <span
                key={v}
                style={{
                  padding: '2px 6px',
                  background: 'var(--color-primary)',
                  color: 'white',
                  borderRadius: '4px',
                  fontSize: '0.65rem'
                }}
              >
                {v}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Output handle on the right */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{ top: '50%' }}
      />
    </div>
  );
};