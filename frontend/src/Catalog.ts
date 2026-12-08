export type FieldDef =
  | { key: string; label: string; type: 'number'; default: number }
  | { key: string; label: string; type: 'text'; default: string }
  | { key: string; label: string; type: 'select'; options: string[]; default: string }
  | { key: string; label: string; type: 'list'; default: string[] };

export type ComponentDef = {
  kind: string;
  label: string;
  category: string;
  technologies: string[];     // the user can also choose "Other" and type their own
  fields: FieldDef[];
};

export type ArchNodeData = {
  kind: string;
  label: string;
  tech: string;
  props: Record<string, unknown>;
  notes: string;
};

export type ArchEdgeData = {
  protocol: string;              // REST, gRPC, Event, ...
  mode: 'sync' | 'async';
  description: string;           // what it does, e.g. "create short URL"
  notes: string;
};

export const PROTOCOLS = ['REST', 'gRPC', 'GraphQL', 'Event', 'WebSocket', 'SQL', 'Cache read/write'];

// builds the text shown on the arrow
export const edgeLabel = (d: ArchEdgeData) =>
  d.description ? `${d.protocol}: ${d.description}` : d.protocol;

export const CATALOG: ComponentDef[] = [
  // Clients & edge
  { kind: 'client', label: 'Client', category: 'Clients & edge',
    technologies: ['Web app', 'Mobile app', 'Third-party client'], fields: [] },
  { kind: 'cdn', label: 'CDN', category: 'Clients & edge',
    technologies: ['CloudFront', 'Cloudflare', 'Akamai'], fields: [] },
  { kind: 'loadbalancer', label: 'Load Balancer', category: 'Clients & edge',
    technologies: ['AWS ALB', 'NGINX', 'HAProxy'],
    fields: [{ key: 'algorithm', label: 'Algorithm', type: 'select',
               options: ['round-robin', 'least-connections', 'ip-hash'], default: 'round-robin' }] },
  { kind: 'gateway', label: 'API Gateway', category: 'Clients & edge',
    technologies: ['AWS API Gateway', 'Kong', 'Spring Cloud Gateway'],
    fields: [{ key: 'rateLimitPerMin', label: 'Rate limit / min', type: 'number', default: 1000 }] },

  // Compute
  { kind: 'service', label: 'Service', category: 'Compute',
    technologies: ['Spring Boot', 'Node.js', 'Go', 'Python'],
    fields: [{ key: 'instances', label: 'Instances', type: 'number', default: 2 }] },
  { kind: 'worker', label: 'Worker', category: 'Compute',
    technologies: ['Spring Boot', 'Node.js', 'AWS Lambda'],
    fields: [{ key: 'instances', label: 'Instances', type: 'number', default: 1 }] },

  // Data
  { kind: 'database', label: 'Database', category: 'Data',
    technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB', 'Cassandra'],
    fields: [
      { key: 'replicas', label: 'Read replicas', type: 'number', default: 0 },
      { key: 'entities', label: 'Entities', type: 'list', default: [] },
    ] },
  { kind: 'cache', label: 'Cache', category: 'Data',
    technologies: ['Redis', 'Memcached'],
    fields: [
      { key: 'ttlSeconds', label: 'TTL (s)', type: 'number', default: 300 },
      { key: 'strategy', label: 'Strategy', type: 'select',
        options: ['cache-aside', 'write-through', 'write-behind'], default: 'cache-aside' },
    ] },
  { kind: 'storage', label: 'Object Storage', category: 'Data',
    technologies: ['AWS S3', 'Google Cloud Storage', 'MinIO'], fields: [] },
  { kind: 'search', label: 'Search', category: 'Data',
    technologies: ['Elasticsearch', 'OpenSearch'], fields: [] },

  // Messaging
  { kind: 'queue', label: 'Queue', category: 'Messaging',
    technologies: ['AWS SQS', 'RabbitMQ'],
    fields: [{ key: 'deadLetterQueue', label: 'Dead-letter queue', type: 'select',
               options: ['yes', 'no'], default: 'no' }] },
  { kind: 'stream', label: 'Event Stream', category: 'Messaging',
    technologies: ['Kafka', 'AWS Kinesis', 'Pulsar'],
    fields: [
      { key: 'partitions', label: 'Partitions', type: 'number', default: 3 },
      { key: 'retentionHours', label: 'Retention (h)', type: 'number', default: 168 },
    ] },

  // Orchestration
  { kind: 'workflow', label: 'Workflow Engine', category: 'Orchestration',
    technologies: ['Temporal', 'AWS Step Functions', 'Airflow'], fields: [] },

  // External
  { kind: 'external', label: 'External API', category: 'External',
    technologies: ['Stripe', 'Twilio', 'SendGrid'], fields: [] },

      { kind: 'custom', label: 'Custom', category: 'Other',
    technologies: ['Other'], fields: [] },
];

export const findDef = (kind: string) => CATALOG.find((c) => c.kind === kind);