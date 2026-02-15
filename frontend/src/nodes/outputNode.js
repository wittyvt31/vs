import { useState } from 'react';
import { ArrowUpFromLine } from 'lucide-react';
import { BaseNode } from './BaseNode';

const HANDLES = [{ type: 'target', position: 'left', id: 'value' }];

export const OutputNode = ({ id, data, selected }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode id={id} title="Output" icon={ArrowUpFromLine} selected={selected} handles={HANDLES}>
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
            value={outputType}
            onChange={(e) => setOutputType(e.target.value)}
          >
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};
