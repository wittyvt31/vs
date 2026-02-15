import { useState, useRef, useCallback, useEffect } from 'react';
import { Handle, Position, useUpdateNodeInternals } from 'reactflow';
import { Type } from 'lucide-react';
import { BaseNode } from './BaseNode';

const HANDLES = [{ type: 'source', position: 'right', id: 'output' }];

const VARIABLE_REGEX = /\{\{\s*(\w+)\s*\}\}/g;

function extractVariables(text) {
  const set = new Set();
  let m;
  VARIABLE_REGEX.lastIndex = 0;
  while ((m = VARIABLE_REGEX.exec(text)) !== null) set.add(m[1]);
  return [...set];
}

function useAutoResizeTextarea(value) {
  const ref = useRef(null);

  const adjustHeight = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.max(el.scrollHeight, 60)}px`;
  }, []);

  useEffect(() => {
    adjustHeight();
  }, [value, adjustHeight]);

  return { ref, adjustHeight };
}

export const TextNode = ({ id, data, selected }) => {
  const [currText, setCurrText] = useState(data?.text ?? '{{input}}');
  const variables = extractVariables(currText);
  const { ref: textareaRef, adjustHeight } = useAutoResizeTextarea(currText);
  const updateNodeInternals = useUpdateNodeInternals();

  useEffect(() => {
    updateNodeInternals(id);
  }, [id, variables.length, updateNodeInternals]);

  const ROW_HEIGHT = 28;
  const FIRST_HANDLE_TOP = 66;

  return (
    <BaseNode id={id} title="Text" icon={Type} selected={selected} handles={HANDLES}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
        {variables.length > 0 && (
          <div
            className="node-content"
            style={{ flexShrink: 0, paddingRight: 0, minWidth: 0 }}
          >
            {variables.map((name, index) => (
              <div key={name} className="node-handle-row">
                <Handle
                  type="target"
                  position={Position.Left}
                  id={name}
                  style={{
                    top: `${FIRST_HANDLE_TOP + index * ROW_HEIGHT}px`,
                  }}
                />
                <span className="node-handle-badge" title={name}>
                  {name}
                </span>
              </div>
            ))}
          </div>
        )}
        <label className="node-field" style={{ flex: 1, minWidth: 0 }}>
          <span className="node-field-label">Text</span>
          <textarea
            ref={textareaRef}
            className="node-input node-textarea"
            value={currText}
            onChange={(e) => setCurrText(e.target.value)}
            onInput={adjustHeight}
            placeholder="Use {{ variableName }} for inputs"
            rows={2}
          />
        </label>
      </div>
    </BaseNode>
  );
};
