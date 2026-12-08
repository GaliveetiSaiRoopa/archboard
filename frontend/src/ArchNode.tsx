import { Handle, Position, type NodeProps } from '@xyflow/react';

const ICONS: Record<string, string> = {
  client: '💻', cdn: '🌐', loadbalancer: '⚖️', gateway: '🚪',
  service: '⚙️', worker: '🛠️',
  database: '🗄️', cache: '⚡', storage: '🪣', search: '🔍',
  queue: '📬', stream: '🌊',
  workflow: '🔁', external: '🔌', custom: '🧩',
};

export default function ArchNode({ data, selected }: NodeProps) {
  const { kind, label, tech } = data as { kind: string; label: string; tech: string };

  return (
    <div className={`arch-node ${selected ? 'selected' : ''}`}>
      <Handle type="target" position={Position.Top} />
      <div className="arch-node-icon">{ICONS[kind] ?? '📦'}</div>
      <div>
        <div className="arch-node-label">{label}</div>
        <div className="arch-node-tech">{tech}</div>
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}