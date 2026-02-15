import { Bot } from 'lucide-react';
import { BaseNode } from './BaseNode';

const HANDLES = [
  { type: 'target', position: 'left', id: 'system', style: { top: '33.33%' } },
  { type: 'target', position: 'left', id: 'prompt', style: { top: '66.66%' } },
  { type: 'source', position: 'right', id: 'response' },
];

export const LLMNode = ({ id, data, selected }) => (
  <BaseNode id={id} title="LLM" icon={Bot} selected={selected} handles={HANDLES}>
    <span className="node-description">This is a LLM.</span>
  </BaseNode>
);
