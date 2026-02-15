import { useState } from 'react';
import { ArrowDownToLine } from 'lucide-react';
import { BaseNode } from './BaseNode';

const HANDLES = [{ type: 'source', position: 'right', id: 'value' }];

export const InputNode = ({ id, data, selected }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data?.inputType || 'Text');

  return (
    <BaseNode id={id} title="Input" icon={ArrowDownToLine} selected={selected} handles={HANDLES}>
      <div className="node-content">
        <label className="node-field">
          <span className="node-field-label">Name</span>
          <input
            type="text"
            className="node-input"
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
          />
        </label>
        <label className="node-field">
          <span className="node-field-label">Type</span>
          <select
            className="node-select"
            value={inputType}
            onChange={(e) => setInputType(e.target.value)}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
