import { Handle, Position } from 'reactflow';

/**
 * BaseNode – shared shell for all pipeline nodes.
 *
 * @param {string} id – Node id (from ReactFlow), used for handle ids
 * @param {string} title – Header title
 * @param {React.ReactNode} [icon] – Icon component (e.g. from lucide-react) for the header
 * @param {React.ReactNode} [children] – Main content; can include custom Handle components
 * @param {Array<{ type: 'source'|'target', position: 'left'|'right', id: string, style?: object }>} [handles] – Standard handle configs; each handle gets id `${id}-${handle.id}`
 * @param {boolean} [selected] – From ReactFlow; toggles selected border style
 * @param {boolean} [glass] – Enable glassmorphism on the card
 */
export function BaseNode({
  id,
  title,
  icon: Icon,
  children,
  handles = [],
  selected = false,
  glass = false,
}) {
  const positionMap = { left: Position.Left, right: Position.Right };

  return (
    <div
      style={{
        minWidth: 200,
        borderRadius: 10,
        overflow: 'hidden',
        background: glass
          ? 'rgba(20, 20, 31, 0.75)'
          : 'var(--node-bg, var(--surface))',
        border: `1px solid ${selected ? 'var(--info, #3b82f6)' : 'var(--node-border, var(--border))'}`,
        boxShadow: selected
          ? '0 0 0 2px rgba(59, 130, 246, 0.25)'
          : 'var(--node-shadow, 0 4px 24px rgba(0,0,0,0.4))',
        ...(glass && { backdropFilter: 'blur(12px)' }),
      }}
    >
      {/* Standard handles from config */}
      {handles.map((h) => (
        <Handle
          key={h.id}
          type={h.type}
          position={positionMap[h.position] ?? Position.Left}
          id={`${id}-${h.id}`}
          style={h.style}
        />
      ))}

      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '10px 12px',
          background: 'var(--node-header-bg, var(--surface-hover))',
          borderBottom: '1px solid var(--surface-border, rgba(255,255,255,0.06))',
          fontSize: 13,
          fontWeight: 600,
          color: 'var(--text)',
        }}
      >
        {Icon && (
          <span style={{ display: 'flex', color: 'var(--primary)' }}>
            {typeof Icon === 'function' ? <Icon size={16} /> : Icon}
          </span>
        )}
        <span>{title}</span>
      </header>

      <div
        style={{
          padding: 12,
          fontSize: 12,
          color: 'var(--text-secondary)',
        }}
      >
        {children}
      </div>
    </div>
  );
}
