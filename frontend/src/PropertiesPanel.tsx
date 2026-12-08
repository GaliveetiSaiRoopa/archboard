import { useReactFlow, type Node } from '@xyflow/react';
import { findDef, type ArchNodeData, type FieldDef } from './Catalog';

export default function PropertiesPanel({ node }: { node: Node | undefined }) {
  const { updateNodeData } = useReactFlow();

  if (!node) {
    return <aside className="properties"><p className="muted">Select a component to edit it.</p></aside>;
  }

  const data = node.data as ArchNodeData;
  const def = findDef(data.kind);

  // update one top-level value: label, tech or notes
  const set = (key: keyof ArchNodeData, value: unknown) =>
    updateNodeData(node.id, { [key]: value });

  // update one value inside props, keeping the others
  const setProp = (key: string, value: unknown) =>
    updateNodeData(node.id, { props: { ...data.props, [key]: value } });

  return (
    <aside className="properties">
      <h3>Properties</h3>

      <label>Name</label>
      <input value={data.label} onChange={(e) => set('label', e.target.value)} />

      <label>Technology</label>
      <input
        list={`tech-${data.kind}`}
        value={data.tech}
        onChange={(e) => set('tech', e.target.value)}
      />
      <datalist id={`tech-${data.kind}`}>
        {def?.technologies.map((t) => <option key={t} value={t} />)}
      </datalist>

      {def?.fields.map((f) => (
        <div key={f.key}>
          <label>{f.label}</label>
          <FieldInput field={f} value={data.props[f.key]} onChange={(v) => setProp(f.key, v)} />
        </div>
      ))}

      <label>Notes</label>
      <textarea rows={4} value={data.notes} onChange={(e) => set('notes', e.target.value)} />
    </aside>
  );
}

// draws the right input for each field type
function FieldInput({ field, value, onChange }: {
  field: FieldDef;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  switch (field.type) {
    case 'number':
      return <input type="number" value={value as number}
                    onChange={(e) => onChange(Number(e.target.value))} />;
    case 'text':
      return <input value={value as string} onChange={(e) => onChange(e.target.value)} />;
    case 'select':
      return (
        <select value={value as string} onChange={(e) => onChange(e.target.value)}>
          {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      );
    case 'list':
      return (
        <input
          placeholder="comma separated, e.g. Order, OrderItem"
          value={(value as string[]).join(',')}
          onChange={(e) => onChange(e.target.value.split(','))}
        />
      );
  }
}