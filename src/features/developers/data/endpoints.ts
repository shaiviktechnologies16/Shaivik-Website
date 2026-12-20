export interface CodeExamples {
  curl: string;
  python: string;
  node: string;
  dart: string;
}

export interface ApiEndpoint {
  id: string;
  title: string;
  category: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  description: string;
  examples: CodeExamples;
  response: Record<string, unknown>;
  status: string;
}

export const API_ENDPOINTS: ApiEndpoint[] = [
  {
    id: "product-deploy",
    title: "REST Microservices & API Gateway",
    category: "DEVOPS & GATEWAY",
    method: "POST",
    path: "/v1/services/product/deploy",
    description: "Initiates automated cloud microservice provisioning via Shaivik DevOps Gateway.",
    status: "200 OK",
    examples: {
      curl: `curl https://api.shaiviktechnologies.in/v1/services/product/deploy \\
  -H "Authorization: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "project_id": "proj_fintech_v2",
    "environment": "production",
    "cluster": "aws-us-east-1"
  }'`,
      python: `import shaivik_sdk

client = shaivik_sdk.Client(
    api_key="YOUR_API_KEY"
)

deployment = client.services.deploy(
    project_id="proj_fintech_v2",
    environment="production",
    cluster="aws-us-east-1"
)

print(f"Deployment Status: {deployment.status}")`,
      node: `import { ShaivikClient } from "@shaivik/sdk";

const client = new ShaivikClient({
  apiKey: "YOUR_API_KEY"
});

const deployment = await client.services.deploy({
  projectId: "proj_fintech_v2",
  environment: "production",
  cluster: "aws-us-east-1"
});

console.log(\`Deployment Status: \${deployment.status}\`);`,
      dart: `final dio = Dio();

final response = await dio.post(
  'https://api.shaiviktechnologies.in/v1/services/product/deploy',
  options: Options(
    headers: {
      'Authorization': 'YOUR_API_KEY',
    },
  ),
  data: {
    'project_id': 'proj_fintech_v2',
    'environment': 'production',
    'cluster': 'aws-us-east-1',
  },
);`,
    },
    response: {
      status: "success",
      deployment_id: "dep_9849102a",
      environment: "production",
      nodes_active: 12,
      health_check: "100% HEALTHY",
      response_latency_ms: 34,
    },
  },
  {
    id: "vector-query",
    title: "Real-Time Database & Vector Search API",
    category: "ENTERPRISE AI",
    method: "POST",
    path: "/v1/data/vector/query",
    description:
      "Executes high-performance semantic vector similarity search across unstructured enterprise knowledge bases.",
    status: "200 OK",
    examples: {
      curl: `curl https://api.shaiviktechnologies.in/v1/data/vector/query \\
  -H "Authorization: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "collection": "corporate_docs_v3",
    "query": "Extract Q3 financial risk assessment factors",
    "top_k": 5
  }'`,
      python: `import shaivik_sdk

client = shaivik_sdk.Client(api_key="YOUR_API_KEY")

results = client.vector.query(
    collection="corporate_docs_v3",
    query="Extract Q3 financial risk assessment factors",
    top_k=5
)

for match in results.matches:
    print(f"Similarity Score: {match.score} | Title: {match.metadata['title']}")`,
      node: `import { ShaivikClient } from "@shaivik/sdk";

const client = new ShaivikClient({ apiKey: "YOUR_API_KEY" });

const results = await client.vector.query({
  collection: "corporate_docs_v3",
  query: "Extract Q3 financial risk assessment factors",
  topK: 5
});

results.matches.forEach((match) => {
  console.log(\`Score: \${match.score} | Title: \${match.metadata.title}\`);
});`,
      dart: `final dio = Dio();

final response = await dio.post(
  'https://api.shaiviktechnologies.in/v1/data/vector/query',
  options: Options(
    headers: { 'Authorization': 'YOUR_API_KEY' },
  ),
  data: {
    'collection': 'corporate_docs_v3',
    'query': 'Extract Q3 financial risk assessment factors',
    'top_k': 5,
  },
);`,
    },
    response: {
      status: "success",
      total_matches: 5,
      query_latency_ms: 18,
      matches: [
        { id: "doc_88921", score: 0.994, title: "Q3 Financial Audit & Risk Disclosure.pdf" },
        { id: "doc_88922", score: 0.962, title: "Enterprise Compliance Ledger 2026.docx" },
      ],
    },
  },
  {
    id: "webhooks-register",
    title: "CI/CD Webhooks & Trigger Events API",
    category: "AUTOMATION & WEBHOOKS",
    method: "POST",
    path: "/v1/webhooks/register",
    description:
      "Registers bi-directional event trigger webhooks for real-time build, deployment, and AI workflow status updates.",
    status: "201 CREATED",
    examples: {
      curl: `curl https://api.shaiviktechnologies.in/v1/webhooks/register \\
  -H "Authorization: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "target_url": "https://yourdomain.com/webhooks/shaivik-events",
    "events": ["deployment.success", "deployment.failure", "ai.workflow.complete"],
    "secret": "YOUR_WEBHOOK_SECRET_KEY"
  }'`,
      python: `import shaivik_sdk

client = shaivik_sdk.Client(api_key="YOUR_API_KEY")

webhook = client.webhooks.register(
    target_url="https://yourdomain.com/webhooks/shaivik-events",
    events=["deployment.success", "deployment.failure", "ai.workflow.complete"],
    secret="YOUR_WEBHOOK_SECRET_KEY"
)

print(f"Webhook Registered ID: {webhook.id}")`,
      node: `import { ShaivikClient } from "@shaivik/sdk";

const client = new ShaivikClient({ apiKey: "YOUR_API_KEY" });

const webhook = await client.webhooks.register({
  targetUrl: "https://yourdomain.com/webhooks/shaivik-events",
  events: ["deployment.success", "deployment.failure", "ai.workflow.complete"],
  secret: "YOUR_WEBHOOK_SECRET_KEY"
});

console.log(\`Webhook Registered ID: \${webhook.id}\`);`,
      dart: `final dio = Dio();

final response = await dio.post(
  'https://api.shaiviktechnologies.in/v1/webhooks/register',
  options: Options(
    headers: { 'Authorization': 'YOUR_API_KEY' },
  ),
  data: {
    'target_url': 'https://yourdomain.com/webhooks/shaivik-events',
    'events': ['deployment.success', 'deployment.failure', 'ai.workflow.complete'],
    'secret': 'YOUR_WEBHOOK_SECRET_KEY',
  },
);`,
    },
    response: {
      status: "created",
      webhook_id: "wh_301984a1",
      target_url: "https://yourdomain.com/webhooks/shaivik-events",
      active_events_count: 3,
      created_at: "2026-10-08T11:30:00Z",
    },
  },
  {
    id: "telehealth-vitals",
    title: "Pulse Telehealth & Vitals Stream API",
    category: "MEDTECH & TELEMETRY",
    method: "GET",
    path: "/v1/health/telemetry/stream",
    description:
      "Streams real-time HIPAA-compliant patient telemetry data and WebRTC video session health metrics.",
    status: "200 OK",
    examples: {
      curl: `curl "https://api.shaiviktechnologies.in/v1/health/telemetry/stream?patient_id=pat_90124&session_id=sess_8812" \\
  -H "Authorization: YOUR_API_KEY"`,
      python: `import shaivik_sdk

client = shaivik_sdk.Client(api_key="YOUR_API_KEY")

vitals = client.health.get_telemetry(
    patient_id="pat_90124",
    session_id="sess_8812"
)

print(f"Patient Heart Rate: {vitals.heart_rate} BPM | SpO2: {vitals.spo2}%")`,
      node: `import { ShaivikClient } from "@shaivik/sdk";

const client = new ShaivikClient({ apiKey: "YOUR_API_KEY" });

const vitals = await client.health.getTelemetry({
  patientId: "pat_90124",
  sessionId: "sess_8812"
});

console.log(\`Heart Rate: \${vitals.heartRate} BPM | SpO2: \${vitals.spo2}%\`);`,
      dart: `final dio = Dio();

final response = await dio.get(
  'https://api.shaiviktechnologies.in/v1/health/telemetry/stream',
  queryParameters: {
    'patient_id': 'pat_90124',
    'session_id': 'sess_8812',
  },
  options: Options(
    headers: { 'Authorization': 'YOUR_API_KEY' },
  ),
);`,
    },
    response: {
      status: "success",
      patient_id: "pat_90124",
      session_id: "sess_8812",
      vitals: {
        heart_rate_bpm: 72,
        spo2_percent: 99,
        rhythm_status: "NORMAL_RESTING_RHYTHM",
        webrtc_latency_ms: 12,
      },
      hipaa_compliance: "VERIFIED_ENCRYPTED",
    },
  },
];
