import { useReactFlow, type Edge } from '@xyflow/react';
import { PROTOCOLS, edgeLabel, type ArchEdgeData } from './Catalog';

export default function EdgeProperties({ edge }: { edge: Edge }) {
  const { setEdges } = useReactFlow();
  const data = edge.data as ArchEdgeData;

  // update one value, then refresh the label and the animation together
  const set = (key: keyof ArchEdgeData, value: string) => {
    const next = { ...data, [key]: value } as ArchEdgeData;
    setEdges((eds) =>
      eds.map((e) =>
        e.id === edge.id
          ? { ...e, data: next, label: edgeLabel(next), animated: next.mode === 'async' }
          : e,
      ),
    );
  };

  return (
    <aside className="properties">
      <h3>Connection</h3>

      <label>Protocol</label>
      <input list="protocols" value={data.protocol} onChange={(e) => set('protocol', e.target.value)} />
      <datalist id="protocols">
        {PROTOCOLS.map((p) => <option key={p} value={p} />)}
      </datalist>

      <label>Mode</label>
      <select value={data.mode} onChange={(e) => set('mode', e.target.value)}>
        <option value="sync">sync (caller waits)</option>
        <option value="async">async (fire and forget)</option>
      </select>

      <label>Description</label>
      <input
        placeholder="e.g. create short URL"
        value={data.description}
        onChange={(e) => set('description', e.target.value)}
      />

      <label>Notes</label>
      <textarea rows={4} value={data.notes} onChange={(e) => set('notes', e.target.value)} />
    </aside>
  );
}