import { BRIEF_SECTIONS, type DesignBrief } from './Brief';

type Props = {
  brief: DesignBrief;
  onChange: (key: keyof DesignBrief, value: string) => void;
};

export default function BriefPanel({ brief, onChange }: Props) {
  return (
    <div className="properties">
      {BRIEF_SECTIONS.map((s) => (
        <div key={s.key}>
          <label>{s.title}</label>
          <textarea
            rows={4}
            placeholder={s.placeholder}
            value={brief[s.key]}
            onChange={(e) => onChange(s.key, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}