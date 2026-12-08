export type DesignBrief = {
  functional: string;
  nonFunctional: string;
  estimates: string;
  apis: string;
  dataModel: string;
  metrics: string;
  tradeoffs: string;
};

export const BRIEF_SECTIONS: { key: keyof DesignBrief; title: string; placeholder: string }[] = [
  { key: 'functional', title: 'Functional requirements',
    placeholder: '- Create a short URL for a long URL\n- Redirect short URL to long URL\n- Optional custom alias and expiry' },
  { key: 'nonFunctional', title: 'Non-functional requirements',
    placeholder: '- Redirect p99 < 50 ms\n- 99.99% availability\n- Read:write ratio ~100:1' },
  { key: 'estimates', title: 'Capacity estimates',
    placeholder: '- 100M new URLs/month → ~40 writes/s\n- ~4,000 redirects/s\n- ~500 bytes/URL → ~3 TB over 5 years' },
  { key: 'apis', title: 'APIs',
    placeholder: 'POST /urls { longUrl, alias? } → 201 { shortCode }\nGET /{code} → 302 Location: longUrl' },
  { key: 'dataModel', title: 'Data model',
    placeholder: 'url(code PK, long_url, created_at, expires_at, user_id)' },
  { key: 'metrics', title: 'Metrics & monitoring',
    placeholder: '- Redirect latency p50/p99\n- Cache hit ratio (target > 90%)\n- 4xx/5xx rate' },
  { key: 'tradeoffs', title: 'Trade-offs & deep dives',
    placeholder: '- Base62 counter vs hash: collisions vs predictability\n- 301 vs 302: caching vs analytics' },
];

export const emptyBrief: DesignBrief = {
  functional: '', nonFunctional: '', estimates: '', apis: '',
  dataModel: '', metrics: '', tradeoffs: '',
};