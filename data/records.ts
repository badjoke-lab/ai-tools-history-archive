import type { Record } from './schema';

export const records: Record[] = [
  {
    id: 'atha_000001',
    slug: 'bard',
    name: 'Bard',
    aliases: ['Google Bard'],
    entity_type: 'product',
    category: ['chat_assistant'],
    operator: 'Google',
    country: 'United States',
    status: 'rebranded',
    current_state: 'The Bard brand was rebranded into Gemini as part of Google’s broader Gemini product family.',
    launched_at: '2023',
    ended_at: '2024-02-08',
    last_known_url: 'https://bard.google.com/',
    current_url_status: 'redirected',
    summary: 'Bard was Google’s AI chatbot product name before Google announced that Bard would become Gemini in February 2024.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000001',
        record_id: 'atha_000001',
        date: '2024-02-08',
        type: 'rebrand',
        title: 'Bard became Gemini',
        description: 'Google announced that Bard would become Gemini and introduced Gemini as the main product family name.',
        evidence_ids: ['atha_evidence_000001'],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000001',
        record_id: 'atha_000001',
        event_id: 'atha_event_000001',
        title: 'Bard becomes Gemini: Try Ultra 1.0 and a new mobile app today',
        url: 'https://blog.google/products/gemini/bard-gemini-advanced-app/',
        source_type: 'official_blog',
        publisher: 'Google',
        published_at: '2024-02-08',
        accessed_at: '2026-06-05',
        supports: ['rebrand', 'current_state', 'operator_statement'],
        reliability: 'high'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-06-05'
  },
  {
    id: 'atha_000002',
    slug: 'openai-ai-text-classifier',
    name: 'OpenAI AI Text Classifier',
    aliases: ['AI Text Classifier'],
    entity_type: 'service',
    category: ['education', 'research'],
    operator: 'OpenAI',
    country: 'United States',
    status: 'shutdown',
    current_state: 'The classifier is no longer available, according to OpenAI’s update note.',
    launched_at: '2023-01-31',
    ended_at: '2023-07-20',
    last_known_url: 'https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/',
    current_url_status: 'live_verified',
    summary: 'OpenAI released a classifier intended to indicate AI-written text, then later made it unavailable due to its low rate of accuracy.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000002',
        record_id: 'atha_000002',
        date: '2023-07-20',
        type: 'shutdown',
        title: 'AI Text Classifier became unavailable',
        description: 'OpenAI updated the classifier announcement to state that the AI Text Classifier was no longer available due to its low rate of accuracy.',
        evidence_ids: ['atha_evidence_000002'],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000002',
        record_id: 'atha_000002',
        event_id: 'atha_event_000002',
        title: 'New AI classifier for indicating AI-written text',
        url: 'https://openai.com/index/new-ai-classifier-for-indicating-ai-written-text/',
        source_type: 'official_announcement',
        publisher: 'OpenAI',
        published_at: '2023-01-31',
        accessed_at: '2026-06-05',
        supports: ['shutdown', 'current_state', 'reason_note'],
        reliability: 'high'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-06-05'
  },
  {
    id: 'atha_000003',
    slug: 'copilot-gpt-builder',
    name: 'Copilot GPT Builder',
    aliases: ['Microsoft Copilot GPT Builder', 'GPT Builder in Copilot Pro'],
    entity_type: 'feature',
    category: ['chat_assistant', 'agent_automation'],
    operator: 'Microsoft',
    country: 'United States',
    status: 'feature_removed',
    current_state: 'The Copilot GPT Builder feature has been retired and associated GPTs/GPT data were deleted according to Microsoft support documentation.',
    launched_at: '2024',
    ended_at: '2024-07-14',
    last_known_url: 'https://support.microsoft.com/en-us/microsoft-copilot/gpt-builder-has-been-retired',
    current_url_status: 'live_verified',
    summary: 'Copilot GPT Builder was a Copilot Pro feature for creating GPTs. Microsoft support documentation states that the feature has been retired.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000003',
        record_id: 'atha_000003',
        date: '2024-07-14',
        type: 'feature_removed',
        title: 'Copilot GPT Builder retired',
        description: 'Microsoft retired GPT Builder in Copilot Pro and removed associated GPTs and GPT data.',
        evidence_ids: ['atha_evidence_000003'],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000003',
        record_id: 'atha_000003',
        event_id: 'atha_event_000003',
        title: 'GPT Builder has been retired',
        url: 'https://support.microsoft.com/en-us/microsoft-copilot/gpt-builder-has-been-retired',
        source_type: 'official_support',
        publisher: 'Microsoft Support',
        accessed_at: '2026-06-05',
        supports: ['feature_removed', 'current_state', 'data_deletion_note'],
        reliability: 'high'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-06-05'
  },
  {
    id: 'atha_000004',
    slug: 'openai-gpt-3-base-models',
    name: 'OpenAI GPT-3 base models',
    aliases: ['ada', 'babbage', 'curie', 'davinci', 'text-davinci-003'],
    entity_type: 'model',
    category: ['api_model_infra'],
    operator: 'OpenAI',
    country: 'United States',
    status: 'model_discontinued',
    current_state: 'Legacy GPT-3 base and related completion models were retired according to OpenAI’s API deprecations documentation.',
    launched_at: '2020',
    ended_at: '2024-01-04',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI’s deprecations documentation records the retirement of older GPT-3 base and related completion models, including text-davinci-003, as part of the API lifecycle.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000004',
        record_id: 'atha_000004',
        date: '2024-01-04',
        type: 'model_retired',
        title: 'Legacy GPT-3 models retired',
        description: 'OpenAI’s deprecation documentation lists older GPT-3 base and completion models as retired with replacement guidance.',
        evidence_ids: ['atha_evidence_000004'],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000004',
        record_id: 'atha_000004',
        event_id: 'atha_event_000004',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-06-05',
        supports: ['model_retired', 'current_state', 'replacement_guidance'],
        reliability: 'high'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-06-05'
  },
  {
    id: 'atha_000005',
    slug: 'openai-assistants-api',
    name: 'OpenAI Assistants API',
    aliases: ['Assistants API'],
    entity_type: 'api',
    category: ['api_model_infra', 'agent_automation'],
    operator: 'OpenAI',
    country: 'United States',
    status: 'api_discontinued',
    current_state: 'OpenAI officially shut down the Assistants API on August 26, 2026; it is no longer available and integrations must use the Responses API.',
    launched_at: '2023',
    ended_at: '2026-08-26',
    last_known_url: 'https://platform.openai.com/docs/assistants/deep-dive',
    current_url_status: 'live_verified',
    summary: 'The Assistants API was an OpenAI API that was officially shut down on August 26, 2026, with the Responses API documented as the replacement.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000005',
        record_id: 'atha_000005',
        date: '2025-03-11',
        type: 'api_deprecated',
        title: 'Assistants API sunset path announced',
        description: 'OpenAI documented a sunset path for the Assistants API after feature parity with the Responses API, with a target sunset in the first half of 2026.',
        evidence_ids: ['atha_evidence_000005'],
        confidence: 'high'
      },
      {
        id: 'atha_event_000011',
        record_id: 'atha_000005',
        date: '2025-08-26',
        type: 'shutdown_notice',
        title: 'Assistants API shutdown date set for August 26, 2026',
        description: 'OpenAI formally deprecated the Assistants API after Responses API feature parity and set August 26, 2026 as the shutdown date, with migration guidance to the Responses API.',
        evidence_ids: ['atha_evidence_000011', 'atha_evidence_000012'],
        confidence: 'high'
      },
      {
        id: 'atha_event_000012',
        record_id: 'atha_000005',
        date: '2026-08-26',
        type: 'api_shutdown',
        title: 'Assistants API officially shut down',
        description: 'OpenAI officially sunset the Assistants API on August 26, 2026, making it no longer available and directing new integrations to the Responses API.',
        evidence_ids: ['atha_evidence_000013', 'atha_evidence_000016'],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000005',
        record_id: 'atha_000005',
        event_id: 'atha_event_000005',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-06-05',
        supports: ['api_deprecated', 'sunset_path', 'current_state'],
        reliability: 'high'
      },
      {
        id: 'atha_evidence_000011',
        record_id: 'atha_000005',
        event_id: 'atha_event_000011',
        title: 'Assistants API deep dive',
        url: 'https://platform.openai.com/docs/assistants/deep-dive',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-08-19',
        supports: ['api_deprecated', 'shutdown_notice', 'replacement_guidance', 'current_state'],
        reliability: 'high'
      },
      {
        id: 'atha_evidence_000012',
        record_id: 'atha_000005',
        event_id: 'atha_event_000011',
        title: 'Assistants API (v2) FAQ',
        url: 'https://help.openai.com/en/articles/8550641-assistants-api',
        source_type: 'official_support',
        publisher: 'OpenAI',
        accessed_at: '2026-08-19',
        supports: ['api_deprecated', 'shutdown_notice', 'replacement_guidance', 'current_state'],
        reliability: 'high'
      },
      {
        id: 'atha_evidence_000013',
        record_id: 'atha_000005',
        event_id: 'atha_event_000012',
        title: 'Assistants migration guide | OpenAI API',
        url: 'https://developers.openai.com/api/docs/assistants/migration',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-01',
        supports: ['api_shutdown', 'current_state', 'operator_statement'],
        reliability: 'high',
        notes: 'The updated migration guide confirms completed shutdown; the official changelog independently records the August 26 shutdown.'
      },
      {
        id: 'atha_evidence_000016',
        record_id: 'atha_000005',
        event_id: 'atha_event_000012',
        title: 'OpenAI API changelog — August 26, 2026',
        url: 'https://developers.openai.com/api/docs/changelog',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-01',
        supports: ['api_shutdown', 'current_state'],
        reliability: 'high'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-01',
    known_unknowns: []
  },
  {
    id: 'atha_000006',
    slug: 'anthropic-claude-1-and-instant-models',
    name: 'Anthropic Claude 1 and Instant models',
    aliases: ['Claude 1', 'Claude Instant', 'claude-instant-1.2'],
    entity_type: 'model',
    category: ['api_model_infra', 'chat_assistant'],
    operator: 'Anthropic',
    country: 'United States',
    status: 'model_discontinued',
    current_state: 'Claude 1 and Claude Instant models were retired on Anthropic-operated platforms according to Anthropic’s model deprecations documentation.',
    launched_at: '2023',
    ended_at: '2024-11-06',
    last_known_url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations',
    current_url_status: 'live_verified',
    summary: 'Anthropic lists Claude 1 and Claude Instant model variants as retired, with recommended replacement guidance in its model deprecations documentation.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000006',
        record_id: 'atha_000006',
        date: '2024-11-06',
        type: 'model_retired',
        title: 'Claude 1 and Instant models retired',
        description: 'Anthropic’s deprecation history states that Claude 1 and Instant models were retired on November 6, 2024.',
        evidence_ids: ['atha_evidence_000006'],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000006',
        record_id: 'atha_000006',
        event_id: 'atha_event_000006',
        title: 'Anthropic model deprecations',
        url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations',
        source_type: 'official_docs',
        publisher: 'Anthropic',
        accessed_at: '2026-06-08',
        supports: ['model_retired', 'current_state', 'replacement_guidance'],
        reliability: 'high'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-06-08'
  },
  {
    id: 'atha_000007',
    slug: 'anthropic-claude-2-and-sonnet-3-models',
    name: 'Anthropic Claude 2 and Sonnet 3 models',
    aliases: ['Claude 2', 'Claude 2.1', 'Claude Sonnet 3'],
    entity_type: 'model',
    category: ['api_model_infra', 'chat_assistant'],
    operator: 'Anthropic',
    country: 'United States',
    status: 'model_discontinued',
    current_state: 'Claude 2, Claude 2.1, and Claude Sonnet 3 models were retired on Anthropic-operated platforms according to Anthropic’s model deprecations documentation.',
    launched_at: '2023',
    ended_at: '2025-07-21',
    last_known_url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations',
    current_url_status: 'live_verified',
    summary: 'Anthropic’s model lifecycle documentation records the retirement of Claude 2, Claude 2.1, and Claude Sonnet 3 models with replacement guidance.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000007',
        record_id: 'atha_000007',
        date: '2025-07-21',
        type: 'model_retired',
        title: 'Claude 2 and Sonnet 3 models retired',
        description: 'Anthropic’s deprecation history states that Claude 2, Claude 2.1, and Claude Sonnet 3 models were retired on July 21, 2025.',
        evidence_ids: ['atha_evidence_000007'],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000007',
        record_id: 'atha_000007',
        event_id: 'atha_event_000007',
        title: 'Anthropic model deprecations',
        url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations',
        source_type: 'official_docs',
        publisher: 'Anthropic',
        accessed_at: '2026-06-08',
        supports: ['model_retired', 'current_state', 'replacement_guidance'],
        reliability: 'high'
      }
    ],
    related_records: ['anthropic-claude-1-and-instant-models'],
    last_reviewed_at: '2026-06-08'
  },
  {
    id: 'atha_000008',
    slug: 'google-gemini-2-0-flash-models',
    name: 'Google Gemini 2.0 Flash models',
    aliases: ['gemini-2.0-flash', 'gemini-2.0-flash-001', 'gemini-2.0-flash-lite'],
    entity_type: 'model',
    category: ['api_model_infra'],
    operator: 'Google',
    country: 'United States',
    status: 'model_discontinued',
    current_state: 'Google’s Gemini API deprecations page lists Gemini 2.0 Flash model shutdown dates and recommended replacements.',
    launched_at: '2025-02-05',
    ended_at: '2026-06-01',
    last_known_url: 'https://ai.google.dev/gemini-api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'Gemini 2.0 Flash and related Gemini 2.0 Flash Lite model entries are tracked as API model lifecycle records because Google lists shutdown dates and replacements for them.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000008',
        record_id: 'atha_000008',
        date: '2026-06-01',
        type: 'model_retired',
        title: 'Gemini 2.0 Flash model shutdown date reached',
        description: 'Google’s Gemini API deprecations page lists June 1, 2026 shutdown dates for Gemini 2.0 Flash and related Gemini 2.0 Flash Lite models.',
        evidence_ids: ['atha_evidence_000008'],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000008',
        record_id: 'atha_000008',
        event_id: 'atha_event_000008',
        title: 'Gemini deprecations',
        url: 'https://ai.google.dev/gemini-api/docs/deprecations',
        source_type: 'official_docs',
        publisher: 'Google AI for Developers',
        accessed_at: '2026-06-08',
        supports: ['model_retired', 'current_state', 'replacement_guidance'],
        reliability: 'high'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-06-08'
  },
  {
    id: 'atha_000009',
    slug: 'google-text-embedding-004',
    name: 'Google text-embedding-004',
    aliases: ['text-embedding-004'],
    entity_type: 'model',
    category: ['api_model_infra'],
    operator: 'Google',
    country: 'United States',
    status: 'model_discontinued',
    current_state: 'Google’s Gemini API deprecations page lists text-embedding-004 with a January 14, 2026 shutdown date and a recommended replacement.',
    launched_at: '2024-04-09',
    ended_at: '2026-01-14',
    last_known_url: 'https://ai.google.dev/gemini-api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'text-embedding-004 is tracked as a model lifecycle record because Google lists its shutdown date and replacement in the Gemini API deprecations table.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000009',
        record_id: 'atha_000009',
        date: '2026-01-14',
        type: 'model_retired',
        title: 'text-embedding-004 shutdown date reached',
        description: 'Google’s Gemini API deprecations page lists January 14, 2026 as the shutdown date for text-embedding-004.',
        evidence_ids: ['atha_evidence_000009'],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000009',
        record_id: 'atha_000009',
        event_id: 'atha_event_000009',
        title: 'Gemini deprecations',
        url: 'https://ai.google.dev/gemini-api/docs/deprecations',
        source_type: 'official_docs',
        publisher: 'Google AI for Developers',
        accessed_at: '2026-06-08',
        supports: ['model_retired', 'current_state', 'replacement_guidance'],
        reliability: 'high'
      }
    ],
    related_records: ['google-gemini-2-0-flash-models'],
    last_reviewed_at: '2026-06-08'
  },
  {
    id: 'atha_000010',
    slug: 'google-imagen-3-generate-002',
    name: 'Google Imagen 3.0 generate 002',
    aliases: ['imagen-3.0-generate-002', 'Imagen 3'],
    entity_type: 'model',
    category: ['api_model_infra', 'image_generation'],
    operator: 'Google',
    country: 'United States',
    status: 'model_discontinued',
    current_state: 'Google’s Gemini API deprecations page lists imagen-3.0-generate-002 with a November 10, 2025 shutdown date and a recommended replacement.',
    launched_at: '2025-02-06',
    ended_at: '2025-11-10',
    last_known_url: 'https://ai.google.dev/gemini-api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'imagen-3.0-generate-002 is tracked as an image-generation model lifecycle record because Google lists its shutdown date and replacement in the Gemini API deprecations table.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000010',
        record_id: 'atha_000010',
        date: '2025-11-10',
        type: 'model_retired',
        title: 'imagen-3.0-generate-002 shutdown date reached',
        description: 'Google’s Gemini API deprecations page lists November 10, 2025 as the shutdown date for imagen-3.0-generate-002.',
        evidence_ids: ['atha_evidence_000010'],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000010',
        record_id: 'atha_000010',
        event_id: 'atha_event_000010',
        title: 'Gemini deprecations',
        url: 'https://ai.google.dev/gemini-api/docs/deprecations',
        source_type: 'official_docs',
        publisher: 'Google AI for Developers',
        accessed_at: '2026-06-08',
        supports: ['model_retired', 'current_state', 'replacement_guidance'],
        reliability: 'high'
      }
    ],
    related_records: ['google-text-embedding-004'],
    last_reviewed_at: '2026-06-08'
  },
  {
    id: 'atha_000011',
    slug: 'openai-agent-builder',
    name: 'OpenAI Agent Builder',
    aliases: ['Agent Builder'],
    entity_type: 'feature',
    category: ['agent_automation', 'coding_developer'],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI documents that Agent Builder shut down on November 30, 2026; migration options are Agents SDK and ChatGPT Workspace Agents. Some retrieved versions of the deprecations and guide pages still describe the scheduled shutdown.',
    ended_at: '2026-11-30',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI Agent Builder was a legacy agent-building feature retired on November 30, 2026 in favor of Agents SDK and ChatGPT Workspace Agents.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000013',
        record_id: 'atha_000011',
        date: '2026-06-03',
        type: 'api_deprecated',
        title: 'OpenAI Agent Builder deprecation announced',
        description: 'OpenAI listed Agent Builder in its official feature and endpoint deprecations table with a June 3, 2026 notice date and November 30, 2026 shutdown date.',
        evidence_ids: ['atha_evidence_000014'],
        confidence: 'high'
      },
      {
        id: 'atha_event_000014',
        record_id: 'atha_000011',
        date: '2026-11-30',
        type: 'shutdown',
        title: 'OpenAI Agent Builder shutdown confirmed in official documentation',
        description: 'The updated official safety guide records the November 30 shutdown; other retrieved documentation versions retain the earlier scheduled wording.',
        evidence_ids: ['atha_evidence_000014', 'atha_evidence_000017'],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000014',
        record_id: 'atha_000011',
        event_id: 'atha_event_000013',
        title: 'Deprecations | OpenAI API',
        url: 'https://developers.openai.com/api/docs/deprecations',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-01',
        supports: ['api_deprecated', 'shutdown_notice', 'replacement_guidance'],
        reliability: 'high',
        notes: 'Retrieved versions differ: one still lists Deprecated while another includes Agent Builder in Past deprecations.'
      },
      {
        id: 'atha_evidence_000017',
        record_id: 'atha_000011',
        event_id: 'atha_event_000014',
        title: 'Safety for agent workflows',
        url: 'https://developers.openai.com/api/docs/guides/agent-builder-safety?trk=article-ssr-frontend-pulse_little-text-block',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-01',
        supports: ['shutdown', 'current_state', 'operator_statement'],
        reliability: 'high',
        notes: 'The retrieved updated page explicitly confirms the completed November 30 shutdown. Live product access was not tested.'
      }
    ],
    related_records: ['openai-assistants-api'],
    last_reviewed_at: '2026-12-01',
    known_unknowns: ['Exact initial launch date is not established by the cited deprecations table.', 'Documentation versions differ; direct product access was not tested.']
  },
  {
    id: 'atha_000012',
    slug: 'openai-gpt-4-and-gpt-4-turbo',
    name: 'OpenAI GPT-4 and GPT-4 Turbo',
    aliases: ['GPT-4', 'GPT-4 Turbo', 'gpt-4-0613', 'gpt-4-0613-completions', 'gpt-4-completions', 'gpt-4-1106-preview', 'gpt-4-turbo-2024-04-09', 'gpt-4-turbo-completions'],
    entity_type: 'model',
    category: ['api_model_infra', 'chat_assistant'],
    operator: 'OpenAI',
    country: 'United States',
    status: 'model_discontinued',
    current_state: 'OpenAI shut down legacy GPT-4 and GPT-4 Turbo API model snapshots on October 23, 2026, listing gpt-5.6-sol as the replacement.',
    launched_at: '2023',
    ended_at: '2026-10-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI retired the legacy GPT-4 and GPT-4 Turbo API models on October 23, 2026 after giving notice on April 22, 2026.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000015',
        record_id: 'atha_000012',
        date: '2026-04-22',
        type: 'model_deprecated',
        title: 'GPT-4 and GPT-4 Turbo API deprecation noticed',
        description: 'OpenAI issued deprecation notices on April 22, 2026 for gpt-4, gpt-4-0613, gpt-4-1106-preview, and gpt-4-turbo API models.',
        evidence_ids: ['atha_evidence_000015'],
        confidence: 'high'
      },
      {
        id: 'atha_event_000016',
        record_id: 'atha_000012',
        date: '2026-10-23',
        type: 'model_retired',
        title: 'GPT-4 and GPT-4 Turbo API models shut down',
        description: 'OpenAI retired GPT-4 and GPT-4 Turbo API snapshots on October 23, 2026, listing gpt-5.6-sol as the replacement.',
        evidence_ids: ['atha_evidence_000015'],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000015',
        record_id: 'atha_000012',
        event_id: 'atha_event_000015',
        title: 'Deprecations | OpenAI API',
        url: 'https://developers.openai.com/api/docs/deprecations',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-01',
        supports: ['model_deprecated', 'model_retired', 'current_state', 'operator_statement'],
        reliability: 'high',
        notes: 'The affected GPT-4 and GPT-4 Turbo API model IDs are listed under Past deprecations for October 23, 2026.'
      }
    ],
    related_records: ['openai-gpt-3-base-models', 'openai-assistants-api'],
    last_reviewed_at: '2026-12-01',
    known_unknowns: []
  },
  {
    id: 'atha_000013',
    slug: 'anthropic-claude-opus-4-5',
    name: 'Claude Opus 4.5',
    aliases: [
      'claude-opus-4-5-20251101',
      'claude-opus-4-5'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra',
      'chat_assistant'
    ],
    operator: 'Anthropic',
    country: 'United States',
    status: 'deprecated',
    current_state: 'Claude Opus 4.5 has been deprecated by Anthropic with an announced retirement date of January 22, 2027.',
    launched_at: '2025-11-01',
    last_known_url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations',
    current_url_status: 'live_verified',
    summary: 'Claude Opus 4.5 is a frontier language model by Anthropic that was officially deprecated on November 23, 2026, ahead of its scheduled retirement.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000017',
        record_id: 'atha_000013',
        date: '2026-11-23',
        type: 'model_deprecated',
        title: 'Claude Opus 4.5 model deprecated',
        description: 'On November 23, 2026, Anthropic notified developers using Claude Opus 4.5 of its upcoming retirement on the Claude API, recommending migration to Claude Opus 5.5.',
        evidence_ids: [
          'atha_evidence_000018'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000018',
        record_id: 'atha_000013',
        event_id: 'atha_event_000017',
        title: 'Model deprecations',
        url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations.md',
        source_type: 'official_docs',
        publisher: 'Anthropic',
        published_at: '2026-11-23',
        accessed_at: '2026-12-04',
        supports: [
          'model_deprecated',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: On November 23, 2026, Anthropic notified developers using Claude Opus 4.5 of its upcoming retirement on the Claude API.'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-04'
  },
  {
    id: 'atha_000014',
    slug: 'anthropic-claude-opus-4-1',
    name: 'Claude Opus 4.1',
    aliases: [
      'claude-opus-4-1-20250805',
      'claude-opus-4-1'
    ],
    entity_type: 'model',
    category: [
      'chat_assistant',
      'coding_developer'
    ],
    operator: 'Anthropic',
    country: 'United States',
    status: 'retired',
    current_state: 'Claude Opus 4.1 has been retired and requests to the model fail with a 404 error.',
    launched_at: '2025-08-05',
    ended_at: '2026-08-05',
    last_known_url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations',
    current_url_status: 'live_verified',
    summary: 'Claude Opus 4.1 was an Anthropic Claude model version that was deprecated in June 2026 and fully retired on August 5, 2026.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000018',
        record_id: 'atha_000014',
        date: '2026-08-05',
        type: 'model_retired',
        title: 'Claude Opus 4.1 retired',
        description: 'Claude Opus 4.1 was retired on Anthropic-operated platforms following its deprecation notice.',
        evidence_ids: [
          'atha_evidence_000019'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000019',
        record_id: 'atha_000014',
        event_id: 'atha_event_000018',
        title: 'Model deprecations',
        url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations.md',
        source_type: 'official_docs',
        publisher: 'Anthropic',
        published_at: '2026-06-05',
        accessed_at: '2026-12-04',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: 6 | January 22, 2027 |\n| claude-opus-4-1-20250805 | Retired | June 5, 2026 | August 5, 2026 |\n| claude-opus-4-20250514 | Retired | April 14, 2026 | June 15, 2026 |\n| claude-sonnet-5-5 | Active | N/A | Not sooner than September 28, 2027 |\n| claude-sonnet-5 | Active | N/A | Not sooner than June 30, 2027 |\n| claude-sonnet-4-6 | Active | N/A | Not sooner than February 17, 2027 |\n| claude-sonnet-4-5-20250929 | Retired | September 30, 2026 | November 30, 2026 |\n| claude-sonnet-4-20250514 | Retired | April 14, 2026 | June 15, 2026 |\n| claude-3-7-sonnet-20250219 | Retired | October 28, 2025 | February 19, 2026 |\n| claude-haiku-5-5 | Active | N/A | Not sooner than October 7, 2027 |\n| claude-haiku-4-5-20251001 | Active | N/A | Not sooner than October 15, 2026 |\n| claude-3-5-haiku-20241022 | Retired | December 19, 2025 | February 19, 2026 |\n| claude-3-haiku-20240307 | Retired | February 19, 2026 | April 20, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-04'
  },
  {
    id: 'atha_000015',
    slug: 'gemini-1-5-flash-8b',
    name: 'Gemini 1.5 Flash 8B',
    aliases: [
      'gemini-1.5-flash-8b'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra',
      'chat_assistant'
    ],
    operator: 'Google',
    country: 'United States',
    status: 'shutdown',
    current_state: 'The Gemini 1.5 Flash 8B model is shut down.',
    launched_at: '2024-10-03',
    ended_at: '2025-09-29',
    last_known_url: 'https://ai.google.dev/gemini-api/docs/changelog',
    current_url_status: 'live_verified',
    summary: 'Gemini 1.5 Flash 8B was a smaller model in the Gemini 1.5 family provided by Google, which was shut down on September 29, 2025.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000019',
        record_id: 'atha_000015',
        date: '2025-09-29',
        type: 'shutdown',
        title: 'Gemini 1.5 Flash 8B shut down',
        description: 'Google officially shut down the Gemini 1.5 Flash 8B model alongside other Gemini 1.5 models.',
        evidence_ids: [
          'atha_evidence_000020'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000020',
        record_id: 'atha_000015',
        event_id: 'atha_event_000019',
        title: 'Gemini API Changelog',
        url: 'https://ai.google.dev/gemini-api/docs/changelog.md',
        source_type: 'official_changelog',
        publisher: 'Google',
        published_at: '2025-09-29',
        accessed_at: '2026-12-04',
        supports: [
          'shutdown',
          'ended_at'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: *   The following Gemini 1.5 models are now shut down:\n    -   `gemini-1.5-pro`\n    -   `gemini-1.5-flash-8b`\n    -   `gemini-1.5-flash`'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-04'
  },
  {
    id: 'atha_000016',
    slug: 'gemini-embedding-001',
    name: 'Gemini Embedding 001',
    aliases: [
      'gemini-embedding-001'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra',
      'research'
    ],
    operator: 'Google',
    country: 'United States',
    status: 'shutdown',
    current_state: 'The gemini-embedding-001 model has been shut down following its scheduled retirement date.',
    launched_at: '2025-07-14',
    ended_at: '2028-05-14',
    last_known_url: 'https://ai.google.dev/gemini-api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'gemini-embedding-001 was a stable text embedding model provided by Google\'s Gemini API before being scheduled for shutdown in favor of gemini-embedding-2.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000020',
        record_id: 'atha_000016',
        date: '2028-05-14',
        type: 'api_shutdown',
        title: 'Gemini Embedding 001 Shutdown',
        description: 'Google scheduled and executed the shutdown of the gemini-embedding-001 model endpoint.',
        evidence_ids: [
          'atha_evidence_000021'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000021',
        record_id: 'atha_000016',
        event_id: 'atha_event_000020',
        title: 'Gemini API Deprecations',
        url: 'https://ai.google.dev/gemini-api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'Google',
        published_at: '2026-06-05',
        accessed_at: '2026-12-05',
        supports: [
          'shutdown_schedule',
          'replacement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: * `gemini-embedding-001`\n  * July 14, 2025\n  * May 14, 2028\n  * `gemini-embedding-2`\n{% /table %}'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-05'
  },
  {
    id: 'atha_000017',
    slug: 'anthropic-claude-sonnet-4-5',
    name: 'Claude Sonnet 4.5',
    aliases: [
      'claude-sonnet-4-5-20250929',
      'claude-sonnet-4-5'
    ],
    entity_type: 'model',
    category: [
      'chat_assistant',
      'coding_developer',
      'writing_productivity'
    ],
    operator: 'Anthropic',
    country: 'United States',
    status: 'retired',
    current_state: 'The Claude Sonnet 4.5 model has been retired on Anthropic-operated platforms and is listed as deprecated on Amazon Bedrock.',
    launched_at: '2025-09-29',
    ended_at: '2026-11-30',
    last_known_url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations',
    current_url_status: 'live_verified',
    summary: 'Claude Sonnet 4.5 was an AI model provided by Anthropic that was notified for retirement in September 2026 and retired on Anthropic-operated platforms on November 30, 2026.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000021',
        record_id: 'atha_000017',
        date: '2026-09-30',
        type: 'model_deprecated',
        title: 'Claude Sonnet 4.5 retirement notification',
        description: 'On September 30, 2026, Anthropic notified developers using Claude Sonnet 4.5 of its upcoming retirement on the Claude API, scheduled for November 30, 2026.',
        evidence_ids: [
          'atha_evidence_000022'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000022',
        record_id: 'atha_000017',
        event_id: 'atha_event_000021',
        title: 'Model deprecations',
        url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations.md',
        source_type: 'official_docs',
        publisher: 'Anthropic',
        published_at: '2026-09-30',
        accessed_at: '2026-12-05',
        supports: [
          'model_deprecated',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: On September 30, 2026, Anthropic notified developers using Claude Sonnet 4.5 of its upcoming retirement on the Claude API.'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-05'
  },
  {
    id: 'atha_000018',
    slug: 'gemini-1-5-flash',
    name: 'Gemini 1.5 Flash',
    aliases: [
      'gemini-1.5-flash'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra',
      'chat_assistant'
    ],
    operator: 'Google',
    country: 'United States',
    status: 'model_discontinued',
    current_state: 'The Gemini 1.5 Flash model has been shut down.',
    launched_at: '2024-05-10',
    ended_at: '2025-09-29',
    last_known_url: 'https://ai.google.dev/gemini-api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'Gemini 1.5 Flash was Google\'s lightweight multimodal model in the Gemini 1.5 family, officially shut down on September 29, 2025.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000022',
        record_id: 'atha_000018',
        date: '2025-09-29',
        type: 'model_retired',
        title: 'Gemini 1.5 Flash model shut down',
        description: 'Google officially shut down the Gemini 1.5 Flash model as part of its model lifecycle deprecations.',
        evidence_ids: [
          'atha_evidence_000023'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000023',
        record_id: 'atha_000018',
        event_id: 'atha_event_000022',
        title: 'Gemini API Changelog',
        url: 'https://ai.google.dev/gemini-api/docs/changelog.md',
        source_type: 'official_changelog',
        publisher: 'Google',
        published_at: '2025-09-29',
        accessed_at: '2026-12-06',
        supports: [
          'shutdown',
          'model_retired',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: *   The following Gemini 1.5 models are now shut down:\n    -   `gemini-1.5-pro`\n    -   `gemini-1.5-flash-8b`\n    -   `gemini-1.5-flash`'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-06'
  },
  {
    id: 'atha_000019',
    slug: 'gemini-4-argon',
    name: 'Gemini 4 Argon',
    aliases: [
      'gemini-4-argon'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'Google',
    country: 'United States',
    status: 'deprecated',
    current_state: 'Gemini 4 Argon is deprecated; effective December 15, 2026, API requests will automatically route to gemini-4-carbon.',
    launched_at: '2026-10-13',
    ended_at: '2026-12-15',
    last_known_url: 'https://ai.google.dev/gemini-api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'Gemini 4 Argon was a model in the Gemini 4 family deprecated by Google in December 2026 with requests scheduled to route to Gemini 4 Carbon.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000023',
        record_id: 'atha_000019',
        date: '2026-12-01',
        type: 'model_deprecated',
        title: 'Gemini 4 Argon deprecation announcement',
        description: 'Google announced the deprecation of Gemini 4 Argon, noting that effective December 15, 2026, requests will automatically route to gemini-4-carbon.',
        evidence_ids: [
          'atha_evidence_000024'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000024',
        record_id: 'atha_000019',
        event_id: 'atha_event_000023',
        title: 'Gemini API Deprecations',
        url: 'https://ai.google.dev/gemini-api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'Google',
        published_at: '2026-12-01',
        accessed_at: '2026-12-07',
        supports: [
          'model_deprecated',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: {% callout type="caution" %}\n  `gemini-4-argon` is deprecated. Effective December 15, 2026, it will no longer\n  be available to select in Google AI Studio. API requests to `gemini-4-argon`\n  will automatically route to [`gemini-4-carbon`](/docs/models/gemini-4-carbon) at\n  [Gemini 4 Carbon rates](/docs/pricing#gemini-4-carbon). Update your model string\n  to `gemini-4-carbon`, or use [`gemini-4-neon`](/docs/models/gemini-4-neon) for\n  faster responses. Review the\n  [Gemini 4 Carbon migration guide](/docs/whats-new-gemini-4-carbon#migrate-from-gemini-4-argon)\n  or the\n  [Gemini 4 Neon migration guide](/docs/whats-new-gemini-4-neon#migrate-from-gemini-4)\n  before December 15, 2026.'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-07'
  },
  {
    id: 'atha_000020',
    slug: 'gemini-1-5-pro',
    name: 'Gemini 1.5 Pro',
    aliases: [
      'gemini-1.5-pro'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra',
      'chat_assistant'
    ],
    operator: 'Google',
    country: 'United States',
    status: 'model_discontinued',
    current_state: 'The gemini-1.5-pro model has been shut down.',
    launched_at: '2024-04-09',
    ended_at: '2025-09-29',
    last_known_url: 'https://ai.google.dev/',
    current_url_status: 'live_verified',
    summary: 'Gemini 1.5 Pro was a multimodal large language model developed by Google, which was shut down on September 29, 2025.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000024',
        record_id: 'atha_000020',
        date: '2025-09-29',
        type: 'model_retired',
        title: 'Gemini 1.5 Pro shut down',
        description: 'Google shut down the gemini-1.5-pro model as part of its model lifecycle updates.',
        evidence_ids: [
          'atha_evidence_000025'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000025',
        record_id: 'atha_000020',
        event_id: 'atha_event_000024',
        title: 'Gemini API Changelog',
        url: 'https://ai.google.dev/gemini-api/docs/changelog.md',
        source_type: 'official_changelog',
        publisher: 'Google',
        published_at: '2025-09-29',
        accessed_at: '2026-12-08',
        supports: [
          'model_retired',
          'shutdown'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: *   The following Gemini 1.5 models are now shut down:\n    -   `gemini-1.5-pro`\n    -   `gemini-1.5-flash-8b`\n    -   `gemini-1.5-flash`'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-08'
  },
  {
    id: 'atha_000021',
    slug: 'lyria-realtime-exp',
    name: 'Lyria RealTime',
    aliases: [
      'lyria-realtime-exp',
      'Live Music API'
    ],
    entity_type: 'model',
    category: [
      'music_audio',
      'api_model_infra'
    ],
    operator: 'Google',
    country: 'United States',
    status: 'deprecated',
    current_state: 'Lyria RealTime (lyria-realtime-exp) is deprecated and scheduled to shut down on December 15, 2026.',
    launched_at: '2025-05-20',
    ended_at: '2026-12-15',
    last_known_url: 'https://ai.google.dev/gemini-api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'Lyria RealTime (lyria-realtime-exp) is an experimental real-time streaming music generation model in the Gemini API and Google AI Studio, slated for retirement on December 15, 2026.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000025',
        record_id: 'atha_000021',
        date: '2026-12-08',
        type: 'model_deprecated',
        title: 'Lyria RealTime deprecation notice',
        description: 'Google announced that lyria-realtime-exp is deprecated and will shut down on December 15, 2026.',
        evidence_ids: [
          'atha_evidence_000026'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000026',
        record_id: 'atha_000021',
        event_id: 'atha_event_000025',
        title: 'Gemini API changelog',
        url: 'https://ai.google.dev/gemini-api/docs/changelog.md',
        source_type: 'official_changelog',
        publisher: 'Google',
        published_at: '2026-12-08',
        accessed_at: '2026-12-09',
        supports: [
          'model_deprecated',
          'current_state'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: *   **Lyria RealTime deprecation**:\n    [`lyria-realtime-exp`](/docs/models/lyria-realtime-exp) is\n    [deprecated](/docs/deprecations#lyria-preview-models) and will shut down on\n    December 15, 2026. Starting on that date, Lyria RealTime will no longer be\n    available in the Gemini API or Google AI Studio. API requests won\'t\n    automatically reroute. Live Music sessions will fail with WebSocket close\n    errors, and REST calls to `lyria-realtime-exp` will return HTTP `4xx`\n    errors.'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-09'
  },
  {
    id: 'atha_000022',
    slug: 'openai-dall-e-models',
    name: 'DALL·E Model Snapshots',
    aliases: [
      'dall-e-2',
      'dall-e-3'
    ],
    entity_type: 'model',
    category: [
      'image_generation'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'deprecated',
    current_state: 'DALL·E model snapshots dall-e-2 and dall-e-3 were deprecated and removed from the API on May 12, 2026.',
    launched_at: '2022',
    ended_at: '2026-05-12',
    last_known_url: 'https://developers.openai.com/api/docs/changelog',
    current_url_status: 'live_verified',
    summary: 'DALL·E model snapshots dall-e-2 and dall-e-3 were officially deprecated and removed from the OpenAI API on May 12, 2026.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000026',
        record_id: 'atha_000022',
        date: '2026-05-12',
        type: 'model_deprecated',
        title: 'DALL·E model snapshots deprecated and removed',
        description: 'DALL·E model snapshots dall-e-2 and dall-e-3 were deprecated and removed from the API on May 12, 2026.',
        evidence_ids: [
          'atha_evidence_000027'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000027',
        record_id: 'atha_000022',
        event_id: 'atha_event_000026',
        title: 'OpenAI API Changelog',
        url: 'https://developers.openai.com/api/docs/changelog.md',
        source_type: 'official_changelog',
        publisher: 'OpenAI',
        published_at: '2026-05-12',
        accessed_at: '2026-12-09',
        supports: [
          'model_deprecated',
          'current_state'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: DALL·E model snapshots `dall-e-2` and `dall-e-3` were deprecated and removed from the API on May 12, 2026. See the [image generation guide](https://developers.openai.com/api/docs/guides/image-generation) for supported models.'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-09'
  },
  {
    id: 'atha_000023',
    slug: 'genie-4',
    name: 'Genie 4',
    aliases: [],
    entity_type: 'model',
    category: [
      'video_generation',
      'music_audio',
      'api_model_infra'
    ],
    operator: 'Google',
    country: 'United States',
    status: 'active',
    current_state: 'Genie 4 is generally available on the Interactions API for real-time interactive world generation.',
    launched_at: '2026-11-19',
    last_known_url: 'https://ai.google.dev/gemini-api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'Genie 4 is a model released by Google on the Interactions API for real-time interactive world generation, streaming steerable 24 fps video with synchronized stereo audio.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000027',
        record_id: 'atha_000023',
        date: '2026-11-19',
        type: 'launch',
        title: 'Genie 4 generally available',
        description: 'Google released Genie 4 on the Interactions API for real-time interactive world generation.',
        evidence_ids: [
          'atha_evidence_000028'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000028',
        record_id: 'atha_000023',
        event_id: 'atha_event_000027',
        title: 'Gemini API Changelog',
        url: 'https://ai.google.dev/gemini-api/docs/changelog.md',
        source_type: 'official_changelog',
        publisher: 'Google',
        published_at: '2026-11-19',
        accessed_at: '2026-12-11',
        supports: [
          'launch',
          'current_state'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: *   **Genie 4 (`genie-4`) generally available (GA)**: Released\n    [Genie 4](/docs/models/genie-4) (`genie-4`) on the\n    [Interactions API](/docs/genie) (`v1beta`) for real-time interactive world\n    generation, streaming steerable 24 fps 16:9 video with synchronized\n    48 kHz stereo audio over WebRTC and WebSockets. Seed worlds from text, a\n    16:9 reference image, or both, and steer live with WASD/arrow keys and\n    mid-session text events. Available on the paid tier at\n    [pricing](/docs/pricing#genie-4) of $1.50 per 1M input tokens, $9.00\n    per 1M text output tokens, and $17.50 per 1M video output tokens\n    (~$0.10/sec, stereo audio included); see\n    [Interactive world generation with Genie 4](/docs/genie), the\n    [Genie 4 prompt and controls guide](/docs/genie-prompting), and\n    [rate limits](/docs/rate-limits#genie-4).'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-11'
  },
  {
    id: 'atha_000024',
    slug: 'gemini-omni-1-1-flash',
    name: 'Gemini Omni 1.1 Flash',
    aliases: [
      'gemini-omni-1.1-flash'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra',
      'video_generation'
    ],
    operator: 'Google',
    country: 'United States',
    status: 'deprecated',
    current_state: 'Gemini Omni 1.1 Flash is deprecated and requests automatically route to Gemini Omni 1.2 Flash.',
    launched_at: '2026-08-27',
    ended_at: '2026-12-10',
    last_known_url: 'https://ai.google.dev/gemini-api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'Gemini Omni 1.1 Flash was a multimodal flash model from Google that was deprecated in December 2026 in favor of Gemini Omni 1.2 Flash.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000028',
        record_id: 'atha_000024',
        date: '2026-12-10',
        type: 'model_deprecated',
        title: 'Gemini Omni 1.1 Flash deprecation',
        description: 'Google deprecated Gemini Omni 1.1 Flash and routed API requests to Gemini Omni 1.2 Flash.',
        evidence_ids: [
          'atha_evidence_000029'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000029',
        record_id: 'atha_000024',
        event_id: 'atha_event_000028',
        title: 'Gemini API Changelog',
        url: 'https://ai.google.dev/gemini-api/docs/changelog.md',
        source_type: 'official_changelog',
        publisher: 'Google',
        published_at: '2026-12-10',
        accessed_at: '2026-12-13',
        supports: [
          'model_deprecated',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: *   **Gemini Omni 1.1 Flash deprecation**: `gemini-omni-1.1-flash` is\n    [deprecated](/docs/deprecations#gemini-omni-flash-deprecated-models) and is\n    no longer available to select in Google AI Studio. Effective December 10,\n    2026, API requests to `gemini-omni-1.1-flash` route to\n    [`gemini-omni-1.2-flash`](/docs/models/gemini-omni-flash) at\n    [Gemini Omni 1.2 Flash rates](/docs/pricing#gemini-omni-1.2-flash). Update\n    your model string to `gemini-omni-1.2-flash` and review the\n    [Gemini Omni Flash guide](/docs/omni).'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-13'
  },
  {
    id: 'atha_000025',
    slug: 'gemini-2-5-pro',
    name: 'Gemini 2.5 Pro',
    aliases: [
      'gemini-2.5-pro'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra',
      'chat_assistant'
    ],
    operator: 'Google',
    country: 'United States',
    status: 'deprecated',
    current_state: 'Gemini 2.5 Pro is deprecated and is no longer available to select in Google AI Studio. API requests to gemini-2.5-pro automatically route to the replacement model, gemini-3.8-flash.',
    launched_at: '2025-06-17',
    ended_at: '2026-12-01',
    last_known_url: 'https://ai.google.dev/gemini-api/docs/deprecations.md',
    current_url_status: 'live_verified',
    summary: 'Gemini 2.5 Pro was a powerful multimodal model by Google that was officially deprecated, with requests automatically routing to gemini-3.8-flash starting December 1, 2026.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000029',
        record_id: 'atha_000025',
        date: '2026-12-01',
        type: 'model_deprecated',
        title: 'Gemini 2.5 Pro deprecation and automatic routing',
        description: 'Google officially deprecated gemini-2.5-pro, routing all API requests automatically to gemini-3.8-flash effective December 1, 2026.',
        evidence_ids: [
          'atha_evidence_000030'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000030',
        record_id: 'atha_000025',
        event_id: 'atha_event_000029',
        title: 'Gemini API Deprecations',
        url: 'https://ai.google.dev/gemini-api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'Google',
        published_at: '2026-12-01',
        accessed_at: '2026-12-14',
        supports: [
          'model_deprecated',
          'current_state'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: > **Caution:**\n> \n> `gemini-2.5-pro` is deprecated and is no longer available to select in Google AI\n> Studio. API requests to `gemini-2.5-pro` automatically route to the replacement\n> model, [`gemini-3.8-flash`](/docs/models/gemini-3.8-flash), at\n> [Gemini 3.8 Flash rates](/docs/pricing#gemini-3.8-flash). Update your model\n> string to `gemini-3.8-flash` and review the breaking API changes in the\n> [Gemini 3.8 Flash migration guide](/docs/whats-new-gemini-3.8#migrate-to-gemini-3-8-flash).'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-14'
  },
  {
    id: 'atha_000026',
    slug: 'anthropic-claude-opus-4',
    name: 'claude-opus-4-20250514',
    aliases: [
      'claude-opus-4'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra',
      'chat_assistant'
    ],
    operator: 'Anthropic',
    country: 'United States',
    status: 'retired',
    current_state: 'claude-opus-4-20250514 is explicitly listed as Retired by Anthropic on 2026-06-15, after deprecation on 2026-04-14. Scope: Anthropic-operated platforms.',
    ended_at: '2026-06-15',
    last_known_url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations',
    current_url_status: 'live_verified',
    summary: 'claude-opus-4-20250514 is explicitly listed as Retired by Anthropic on 2026-06-15, after deprecation on 2026-04-14. Scope: Anthropic-operated platforms.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000030',
        record_id: 'atha_000026',
        date: '2026-06-15',
        type: 'model_retired',
        title: 'claude-opus-4-20250514 retired',
        description: 'claude-opus-4-20250514 is explicitly listed as Retired by Anthropic on 2026-06-15, after deprecation on 2026-04-14. Scope: Anthropic-operated platforms.',
        evidence_ids: [
          'atha_evidence_000031'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000031',
        record_id: 'atha_000026',
        event_id: 'atha_event_000030',
        title: 'Model deprecations',
        url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations.md',
        source_type: 'official_docs',
        publisher: 'Anthropic',
        accessed_at: '2026-12-14',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | claude-opus-4-20250514 | Retired | April 14, 2026 | June 15, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-14',
    known_unknowns: [
      'Partner-operated platforms may have different retirement dates.'
    ]
  },
  {
    id: 'atha_000027',
    slug: 'anthropic-claude-sonnet-4',
    name: 'claude-sonnet-4-20250514',
    aliases: [
      'claude-sonnet-4'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra',
      'chat_assistant'
    ],
    operator: 'Anthropic',
    country: 'United States',
    status: 'retired',
    current_state: 'claude-sonnet-4-20250514 is explicitly listed as Retired by Anthropic on 2026-06-15, after deprecation on 2026-04-14. Scope: Anthropic-operated platforms.',
    ended_at: '2026-06-15',
    last_known_url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations',
    current_url_status: 'live_verified',
    summary: 'claude-sonnet-4-20250514 is explicitly listed as Retired by Anthropic on 2026-06-15, after deprecation on 2026-04-14. Scope: Anthropic-operated platforms.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000031',
        record_id: 'atha_000027',
        date: '2026-06-15',
        type: 'model_retired',
        title: 'claude-sonnet-4-20250514 retired',
        description: 'claude-sonnet-4-20250514 is explicitly listed as Retired by Anthropic on 2026-06-15, after deprecation on 2026-04-14. Scope: Anthropic-operated platforms.',
        evidence_ids: [
          'atha_evidence_000032'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000032',
        record_id: 'atha_000027',
        event_id: 'atha_event_000031',
        title: 'Model deprecations',
        url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations.md',
        source_type: 'official_docs',
        publisher: 'Anthropic',
        accessed_at: '2026-12-14',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | claude-sonnet-4-20250514 | Retired | April 14, 2026 | June 15, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-14',
    known_unknowns: [
      'Partner-operated platforms may have different retirement dates.'
    ]
  },
  {
    id: 'atha_000028',
    slug: 'anthropic-claude-3-7-sonnet',
    name: 'claude-3-7-sonnet-20250219',
    aliases: [
      'claude-3-7-sonnet'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra',
      'chat_assistant'
    ],
    operator: 'Anthropic',
    country: 'United States',
    status: 'retired',
    current_state: 'claude-3-7-sonnet-20250219 is explicitly listed as Retired by Anthropic on 2026-02-19, after deprecation on 2025-10-28. Scope: Anthropic-operated platforms.',
    ended_at: '2026-02-19',
    last_known_url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations',
    current_url_status: 'live_verified',
    summary: 'claude-3-7-sonnet-20250219 is explicitly listed as Retired by Anthropic on 2026-02-19, after deprecation on 2025-10-28. Scope: Anthropic-operated platforms.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000032',
        record_id: 'atha_000028',
        date: '2026-02-19',
        type: 'model_retired',
        title: 'claude-3-7-sonnet-20250219 retired',
        description: 'claude-3-7-sonnet-20250219 is explicitly listed as Retired by Anthropic on 2026-02-19, after deprecation on 2025-10-28. Scope: Anthropic-operated platforms.',
        evidence_ids: [
          'atha_evidence_000033'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000033',
        record_id: 'atha_000028',
        event_id: 'atha_event_000032',
        title: 'Model deprecations',
        url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations.md',
        source_type: 'official_docs',
        publisher: 'Anthropic',
        accessed_at: '2026-12-14',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | claude-3-7-sonnet-20250219 | Retired | October 28, 2025 | February 19, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-14',
    known_unknowns: [
      'Partner-operated platforms may have different retirement dates.'
    ]
  },
  {
    id: 'atha_000029',
    slug: 'anthropic-claude-3-5-haiku',
    name: 'claude-3-5-haiku-20241022',
    aliases: [
      'claude-3-5-haiku'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra',
      'chat_assistant'
    ],
    operator: 'Anthropic',
    country: 'United States',
    status: 'retired',
    current_state: 'claude-3-5-haiku-20241022 is explicitly listed as Retired by Anthropic on 2026-02-19, after deprecation on 2025-12-19. Scope: Anthropic-operated platforms.',
    ended_at: '2026-02-19',
    last_known_url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations',
    current_url_status: 'live_verified',
    summary: 'claude-3-5-haiku-20241022 is explicitly listed as Retired by Anthropic on 2026-02-19, after deprecation on 2025-12-19. Scope: Anthropic-operated platforms.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000033',
        record_id: 'atha_000029',
        date: '2026-02-19',
        type: 'model_retired',
        title: 'claude-3-5-haiku-20241022 retired',
        description: 'claude-3-5-haiku-20241022 is explicitly listed as Retired by Anthropic on 2026-02-19, after deprecation on 2025-12-19. Scope: Anthropic-operated platforms.',
        evidence_ids: [
          'atha_evidence_000034'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000034',
        record_id: 'atha_000029',
        event_id: 'atha_event_000033',
        title: 'Model deprecations',
        url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations.md',
        source_type: 'official_docs',
        publisher: 'Anthropic',
        accessed_at: '2026-12-14',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | claude-3-5-haiku-20241022 | Retired | December 19, 2025 | February 19, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-14',
    known_unknowns: [
      'Partner-operated platforms may have different retirement dates.'
    ]
  },
  {
    id: 'atha_000030',
    slug: 'anthropic-claude-3-haiku',
    name: 'claude-3-haiku-20240307',
    aliases: [
      'claude-3-haiku'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra',
      'chat_assistant'
    ],
    operator: 'Anthropic',
    country: 'United States',
    status: 'retired',
    current_state: 'claude-3-haiku-20240307 is explicitly listed as Retired by Anthropic on 2026-04-20, after deprecation on 2026-02-19. Scope: Anthropic-operated platforms.',
    ended_at: '2026-04-20',
    last_known_url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations',
    current_url_status: 'live_verified',
    summary: 'claude-3-haiku-20240307 is explicitly listed as Retired by Anthropic on 2026-04-20, after deprecation on 2026-02-19. Scope: Anthropic-operated platforms.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000034',
        record_id: 'atha_000030',
        date: '2026-04-20',
        type: 'model_retired',
        title: 'claude-3-haiku-20240307 retired',
        description: 'claude-3-haiku-20240307 is explicitly listed as Retired by Anthropic on 2026-04-20, after deprecation on 2026-02-19. Scope: Anthropic-operated platforms.',
        evidence_ids: [
          'atha_evidence_000035'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000035',
        record_id: 'atha_000030',
        event_id: 'atha_event_000034',
        title: 'Model deprecations',
        url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations.md',
        source_type: 'official_docs',
        publisher: 'Anthropic',
        accessed_at: '2026-12-14',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | claude-3-haiku-20240307 | Retired | February 19, 2026 | April 20, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-14',
    known_unknowns: [
      'Partner-operated platforms may have different retirement dates.'
    ]
  },
  {
    id: 'atha_000031',
    slug: 'openai-gpt-image-1-mini',
    name: 'gpt-image-1-mini',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-image-1-mini in its past API deprecations, with a shutdown date of 2026-12-01 and notice date 2026-06-02. Scope: standard OpenAI API.',
    ended_at: '2026-12-01',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-image-1-mini in its past API deprecations, with a shutdown date of 2026-12-01 and notice date 2026-06-02. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000035',
        record_id: 'atha_000031',
        date: '2026-12-01',
        type: 'model_retired',
        title: 'gpt-image-1-mini standard API shutdown',
        description: 'OpenAI lists gpt-image-1-mini in its past API deprecations, with a shutdown date of 2026-12-01 and notice date 2026-06-02. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000036'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000036',
        record_id: 'atha_000031',
        event_id: 'atha_event_000035',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-14',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Dec 1, 2026**                                                                              | <a id="2026-06-02-gpt-image-model-deprecations"></a>`gpt-image-1-mini`                                                                                                                          | `gpt-image-2.6-sunburst` or `gpt-image-2.6-flare`                                                     | Jun 2, 2026  |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-14',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000032',
    slug: 'openai-gpt-image-1-5',
    name: 'gpt-image-1.5',
    aliases: [
      'gpt-image-1.5-2025-12-16'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-image-1.5, gpt-image-1.5-2025-12-16 in its past API deprecations, with a shutdown date of 2026-12-01 and notice date 2026-06-02. Scope: standard OpenAI API.',
    ended_at: '2026-12-01',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-image-1.5, gpt-image-1.5-2025-12-16 in its past API deprecations, with a shutdown date of 2026-12-01 and notice date 2026-06-02. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000036',
        record_id: 'atha_000032',
        date: '2026-12-01',
        type: 'model_retired',
        title: 'gpt-image-1.5 standard API shutdown',
        description: 'OpenAI lists gpt-image-1.5, gpt-image-1.5-2025-12-16 in its past API deprecations, with a shutdown date of 2026-12-01 and notice date 2026-06-02. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000037'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000037',
        record_id: 'atha_000032',
        event_id: 'atha_event_000036',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-14',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Dec 1, 2026**                                                                              | `gpt-image-1.5`, `gpt-image-1.5-2025-12-16`                                                                                                                                                           | `gpt-image-2.6-sunburst` or `gpt-image-2.6-flare`                                                     | Jun 2, 2026  |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-14',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000033',
    slug: 'openai-chatgpt-image-latest',
    name: 'chatgpt-image-latest',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists chatgpt-image-latest in its past API deprecations, with a shutdown date of 2026-12-01 and notice date 2026-06-02. Scope: standard OpenAI API.',
    ended_at: '2026-12-01',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists chatgpt-image-latest in its past API deprecations, with a shutdown date of 2026-12-01 and notice date 2026-06-02. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000037',
        record_id: 'atha_000033',
        date: '2026-12-01',
        type: 'model_retired',
        title: 'chatgpt-image-latest standard API shutdown',
        description: 'OpenAI lists chatgpt-image-latest in its past API deprecations, with a shutdown date of 2026-12-01 and notice date 2026-06-02. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000038'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000038',
        record_id: 'atha_000033',
        event_id: 'atha_event_000037',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-14',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Dec 1, 2026**                                                                              | `chatgpt-image-latest`                                                                                                                                                                                | `gpt-image-2.6-sunburst` or `gpt-image-2.6-flare`                                                     | Jun 2, 2026  |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-14',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000034',
    slug: 'openai-gpt-3-5-turbo-0125',
    name: 'gpt-3.5-turbo-0125',
    aliases: [
      'gpt-3.5-turbo',
      'gpt-3.5-turbo-completions'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-3.5-turbo-0125, gpt-3.5-turbo, gpt-3.5-turbo-completions in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-10-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-3.5-turbo-0125, gpt-3.5-turbo, gpt-3.5-turbo-completions in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000038',
        record_id: 'atha_000034',
        date: '2026-10-23',
        type: 'model_retired',
        title: 'gpt-3.5-turbo-0125 standard API shutdown',
        description: 'OpenAI lists gpt-3.5-turbo-0125, gpt-3.5-turbo, gpt-3.5-turbo-completions in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000039'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000039',
        record_id: 'atha_000034',
        event_id: 'atha_event_000038',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-14',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 23, 2026**                                                                             | <a id="2026-04-22-legacy-gpt-model-snapshots"></a>`gpt-3.5-turbo-0125`, `gpt-3.5-turbo`, `gpt-3.5-turbo-completions`                                                                            | `gpt-5.6-terra`                                                                                       | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-14',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000035',
    slug: 'openai-gpt-4-1-nano',
    name: 'gpt-4.1-nano',
    aliases: [
      'gpt-4.1-nano-2025-04-14'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4.1-nano, gpt-4.1-nano-2025-04-14 in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-10-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4.1-nano, gpt-4.1-nano-2025-04-14 in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000039',
        record_id: 'atha_000035',
        date: '2026-10-23',
        type: 'model_retired',
        title: 'gpt-4.1-nano standard API shutdown',
        description: 'OpenAI lists gpt-4.1-nano, gpt-4.1-nano-2025-04-14 in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000040'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000040',
        record_id: 'atha_000035',
        event_id: 'atha_event_000039',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-14',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 23, 2026**                                                                             | `gpt-4.1-nano`, `gpt-4.1-nano-2025-04-14`                                                                                                                                                             | `gpt-5.6-luna`                                                                                        | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-14',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    "id": "atha_810101",
    "slug": "amazon-codewhisperer",
    "name": "Amazon CodeWhisperer",
    "aliases": [
      "CodeWhisperer"
    ],
    "entity_type": "product",
    "category": [
      "coding_developer"
    ],
    "operator": "Amazon Web Services",
    "country": "United States",
    "status": "merged",
    "current_state": "CodeWhisperer became part of Amazon Q Developer. AWS carried inline code suggestions and security scanning into the successor, rather than retiring those features.",
    "ended_at": "2024-04-30",
    "last_known_url": "https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/doc-history.html",
    "current_url_status": "live_verified",
    "summary": "AWS incorporated its CodeWhisperer coding assistant into Amazon Q Developer when the latter became generally available.",
    "confidence": "high",
    "events": [
      {
        "id": "atha_event_810101",
        "record_id": "atha_810101",
        "date": "2024-04-30",
        "type": "merger",
        "title": "CodeWhisperer became part of Amazon Q Developer",
        "description": "The Amazon Q Developer release incorporated CodeWhisperer; the date marks the product transition, not the end of its core coding capabilities.",
        "evidence_ids": [
          "atha_evidence_810101"
        ],
        "confidence": "high"
      }
    ],
    "evidence": [
      {
        "id": "atha_evidence_810101",
        "record_id": "atha_810101",
        "event_id": "atha_event_810101",
        "title": "Document history for the Amazon Q Developer User Guide",
        "url": "https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/doc-history.html",
        "source_type": "official_docs",
        "publisher": "Amazon Web Services",
        "accessed_at": "2026-12-14",
        "supports": [
          "merger",
          "current_state",
          "operator_statement"
        ],
        "reliability": "high"
      }
    ],
    "related_records": [],
    "last_reviewed_at": "2026-12-14",
    "known_unknowns": []
  },
  {
    "id": "atha_810102",
    "slug": "openai-sora-web-app",
    "name": "OpenAI Sora web and app",
    "aliases": [
      "Sora",
      "Sora app",
      "sora.com"
    ],
    "entity_type": "product",
    "category": [
      "video_generation"
    ],
    "operator": "OpenAI",
    "country": "United States",
    "status": "shutdown",
    "current_state": "OpenAI says the consumer Sora website and app were discontinued on April 26, 2026. The developer API had a separate lifecycle.",
    "ended_at": "2026-04-26",
    "last_known_url": "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation",
    "current_url_status": "live_verified",
    "summary": "OpenAI discontinued the consumer interfaces for Sora video generation. This record covers only the Sora website and app, not its developer API or model endpoints.",
    "confidence": "high",
    "events": [
      {
        "id": "atha_event_810102",
        "record_id": "atha_810102",
        "date": "2026-04-26",
        "type": "shutdown",
        "title": "The Sora web and app experiences ended",
        "description": "OpenAI gives April 26, 2026 for the consumer web and app discontinuation and a distinct date for its developer API.",
        "evidence_ids": [
          "atha_evidence_810102"
        ],
        "confidence": "high"
      }
    ],
    "evidence": [
      {
        "id": "atha_evidence_810102",
        "record_id": "atha_810102",
        "event_id": "atha_event_810102",
        "title": "What to know about the Sora discontinuation",
        "url": "https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation",
        "source_type": "official_support",
        "publisher": "OpenAI",
        "accessed_at": "2026-12-14",
        "supports": [
          "shutdown",
          "current_state",
          "operator_statement"
        ],
        "reliability": "high"
      }
    ],
    "related_records": [],
    "last_reviewed_at": "2026-12-14",
    "known_unknowns": []
  },
  {
    id: 'atha_000036',
    slug: 'openai-gpt-5',
    name: 'gpt-5',
    aliases: [
      'gpt-5-2025-08-07'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5, gpt-5-2025-08-07 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
    ended_at: '2026-12-11',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5, gpt-5-2025-08-07 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000040',
        record_id: 'atha_000036',
        date: '2026-12-11',
        type: 'model_retired',
        title: 'gpt-5 standard API shutdown',
        description: 'OpenAI lists gpt-5, gpt-5-2025-08-07 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000041'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000041',
        record_id: 'atha_000036',
        event_id: 'atha_event_000040',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-15',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Dec 11, 2026**                                                                             | <a id="2026-06-11-gpt-5-and-o3-model-deprecations"></a>`gpt-5`, `gpt-5-2025-08-07`                                                                                                              | `gpt-6.2-sol`                                                                                         | Jun 11, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-15',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000037',
    slug: 'openai-gpt-5-mini',
    name: 'gpt-5-mini',
    aliases: [
      'gpt-5-mini-2025-08-07'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5-mini, gpt-5-mini-2025-08-07 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
    ended_at: '2026-12-11',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5-mini, gpt-5-mini-2025-08-07 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000041',
        record_id: 'atha_000037',
        date: '2026-12-11',
        type: 'model_retired',
        title: 'gpt-5-mini standard API shutdown',
        description: 'OpenAI lists gpt-5-mini, gpt-5-mini-2025-08-07 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000042'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000042',
        record_id: 'atha_000037',
        event_id: 'atha_event_000041',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-15',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Dec 11, 2026**                                                                             | `gpt-5-mini`, `gpt-5-mini-2025-08-07`                                                                                                                                                                 | `gpt-6.1-terra`                                                                                       | Jun 11, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-15',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000038',
    slug: 'openai-gpt-5-nano',
    name: 'gpt-5-nano',
    aliases: [
      'gpt-5-nano-2025-08-07'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5-nano, gpt-5-nano-2025-08-07 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
    ended_at: '2026-12-11',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5-nano, gpt-5-nano-2025-08-07 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000042',
        record_id: 'atha_000038',
        date: '2026-12-11',
        type: 'model_retired',
        title: 'gpt-5-nano standard API shutdown',
        description: 'OpenAI lists gpt-5-nano, gpt-5-nano-2025-08-07 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000043'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000043',
        record_id: 'atha_000038',
        event_id: 'atha_event_000042',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-15',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Dec 11, 2026**                                                                             | `gpt-5-nano`, `gpt-5-nano-2025-08-07`                                                                                                                                                                 | `gpt-6-luna`                                                                                          | Jun 11, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-15',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000039',
    slug: 'openai-gpt-5-pro',
    name: 'gpt-5-pro',
    aliases: [
      'gpt-5-pro-2025-10-06'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5-pro, gpt-5-pro-2025-10-06 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
    ended_at: '2026-12-11',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5-pro, gpt-5-pro-2025-10-06 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000043',
        record_id: 'atha_000039',
        date: '2026-12-11',
        type: 'model_retired',
        title: 'gpt-5-pro standard API shutdown',
        description: 'OpenAI lists gpt-5-pro, gpt-5-pro-2025-10-06 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000044'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000044',
        record_id: 'atha_000039',
        event_id: 'atha_event_000043',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-15',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Dec 11, 2026**                                                                             | `gpt-5-pro`, `gpt-5-pro-2025-10-06`                                                                                                                                                                   | `gpt-6.2-sol` (`reasoning.mode: pro`) in the Responses API                                            | Jun 11, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-15',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000040',
    slug: 'openai-o3-pro',
    name: 'o3-pro',
    aliases: [
      'o3-pro-2025-06-10'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists o3-pro, o3-pro-2025-06-10 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
    ended_at: '2026-12-11',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists o3-pro, o3-pro-2025-06-10 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000044',
        record_id: 'atha_000040',
        date: '2026-12-11',
        type: 'model_retired',
        title: 'o3-pro standard API shutdown',
        description: 'OpenAI lists o3-pro, o3-pro-2025-06-10 in its past API deprecations, with a shutdown date of 2026-12-11 and notice date 2026-06-11. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000045'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000045',
        record_id: 'atha_000040',
        event_id: 'atha_event_000044',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-16',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Dec 11, 2026**                                                                             | `o3-pro`, `o3-pro-2025-06-10`                                                                                                                                                                         | `gpt-6.2-sol` (`reasoning.mode: pro`) in the Responses API                                            | Jun 11, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-16',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000041',
    slug: 'openai-gpt-4o-2024-05-13',
    name: 'gpt-4o-2024-05-13',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4o-2024-05-13 in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-10-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4o-2024-05-13 in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000045',
        record_id: 'atha_000041',
        date: '2026-10-23',
        type: 'model_retired',
        title: 'gpt-4o-2024-05-13 standard API shutdown',
        description: 'OpenAI lists gpt-4o-2024-05-13 in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000046'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000046',
        record_id: 'atha_000041',
        event_id: 'atha_event_000045',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-16',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 23, 2026**                                                                             | `gpt-4o-2024-05-13`                                                                                                                                                                                   | `gpt-5.6-sol`                                                                                         | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-16',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000042',
    slug: 'openai-gpt-image-1',
    name: 'gpt-image-1',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-image-1 in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-10-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-image-1 in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000046',
        record_id: 'atha_000042',
        date: '2026-10-23',
        type: 'model_retired',
        title: 'gpt-image-1 standard API shutdown',
        description: 'OpenAI lists gpt-image-1 in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000047'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000047',
        record_id: 'atha_000042',
        event_id: 'atha_event_000046',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-16',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 23, 2026**                                                                             | `gpt-image-1`                                                                                                                                                                                         | `gpt-image-2.5-sunburst` or `gpt-image-2.5-flare`                                                     | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-16',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000043',
    slug: 'openai-o1-pro',
    name: 'o1-pro',
    aliases: [
      'o1-pro-2025-03-19'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists o1-pro-2025-03-19, o1-pro in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-10-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists o1-pro-2025-03-19, o1-pro in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000047',
        record_id: 'atha_000043',
        date: '2026-10-23',
        type: 'model_retired',
        title: 'o1-pro standard API shutdown',
        description: 'OpenAI lists o1-pro-2025-03-19, o1-pro in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000048'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000048',
        record_id: 'atha_000043',
        event_id: 'atha_event_000047',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-16',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 23, 2026**                                                                             | `o1-pro-2025-03-19`, `o1-pro`                                                                                                                                                                         | `gpt-5.6-sol` (`reasoning.mode: pro`)                                                                 | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-16',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000044',
    slug: 'openai-o3-mini',
    name: 'o3-mini',
    aliases: [
      'o3-mini-2025-01-31'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists o3-mini-2025-01-31, o3-mini in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-10-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists o3-mini-2025-01-31, o3-mini in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000048',
        record_id: 'atha_000044',
        date: '2026-10-23',
        type: 'model_retired',
        title: 'o3-mini standard API shutdown',
        description: 'OpenAI lists o3-mini-2025-01-31, o3-mini in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000049'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000049',
        record_id: 'atha_000044',
        event_id: 'atha_event_000048',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-16',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 23, 2026**                                                                             | `o3-mini-2025-01-31`, `o3-mini`                                                                                                                                                                       | `gpt-5.6-sol`                                                                                         | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-16',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000045',
    slug: 'openai-ft-o4-mini-2025-04-16',
    name: 'ft-o4-mini-2025-04-16',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists ft-o4-mini-2025-04-16 in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-10-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists ft-o4-mini-2025-04-16 in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000049',
        record_id: 'atha_000045',
        date: '2026-10-23',
        type: 'model_retired',
        title: 'ft-o4-mini-2025-04-16 standard API shutdown',
        description: 'OpenAI lists ft-o4-mini-2025-04-16 in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000050'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000050',
        record_id: 'atha_000045',
        event_id: 'atha_event_000049',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-16',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 23, 2026**                                                                             | `ft-o4-mini-2025-04-16`                                                                                                                                                                               | `gpt-5.6-terra`                                                                                       | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-16',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000046',
    slug: 'openai-o4-mini',
    name: 'o4-mini',
    aliases: [
      'o4-mini-2025-04-16'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists o4-mini-2025-04-16, o4-mini in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-10-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists o4-mini-2025-04-16, o4-mini in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000050',
        record_id: 'atha_000046',
        date: '2026-10-23',
        type: 'model_retired',
        title: 'o4-mini standard API shutdown',
        description: 'OpenAI lists o4-mini-2025-04-16, o4-mini in its past API deprecations, with a shutdown date of 2026-10-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000051'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000051',
        record_id: 'atha_000046',
        event_id: 'atha_event_000050',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-16',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 23, 2026**                                                                             | `o4-mini-2025-04-16`, `o4-mini`                                                                                                                                                                       | `gpt-5.6-terra`                                                                                       | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-16',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000047',
    slug: 'openai-gpt-5-4-cyber',
    name: 'gpt-5.4-cyber',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5.4-cyber in its past API deprecations, with a shutdown date of 2026-10-01 and notice date 2026-09-11. Scope: standard OpenAI API.',
    ended_at: '2026-10-01',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5.4-cyber in its past API deprecations, with a shutdown date of 2026-10-01 and notice date 2026-09-11. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000051',
        record_id: 'atha_000047',
        date: '2026-10-01',
        type: 'model_retired',
        title: 'gpt-5.4-cyber standard API shutdown',
        description: 'OpenAI lists gpt-5.4-cyber in its past API deprecations, with a shutdown date of 2026-10-01 and notice date 2026-09-11. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000052'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000052',
        record_id: 'atha_000047',
        event_id: 'atha_event_000051',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-16',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 1, 2026**                                                                              | <a id="2026-09-11-gpt-54-cyber"></a>`gpt-5.4-cyber`                                                                                                                                             | The most capable cyber model available to you.                                                        | Sep 11, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-16',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000048',
    slug: 'openai-gpt-3-5-turbo-instruct',
    name: 'gpt-3.5-turbo-instruct',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-3.5-turbo-instruct in its past API deprecations, with a shutdown date of 2026-09-28 and notice date 2025-09-26. Scope: standard OpenAI API.',
    ended_at: '2026-09-28',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-3.5-turbo-instruct in its past API deprecations, with a shutdown date of 2026-09-28 and notice date 2025-09-26. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000052',
        record_id: 'atha_000048',
        date: '2026-09-28',
        type: 'model_retired',
        title: 'gpt-3.5-turbo-instruct standard API shutdown',
        description: 'OpenAI lists gpt-3.5-turbo-instruct in its past API deprecations, with a shutdown date of 2026-09-28 and notice date 2025-09-26. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000053'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000053',
        record_id: 'atha_000048',
        event_id: 'atha_event_000052',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-16',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Sep 28, 2026**                                                                             | <a id="2025-09-26-legacy-gpt-model-snapshots"></a>`gpt-3.5-turbo-instruct`                                                                                                                      | `gpt-5.6-terra`                                                                                       | Sep 26, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-16',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000049',
    slug: 'openai-babbage-002',
    name: 'babbage-002',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists babbage-002 in its past API deprecations, with a shutdown date of 2026-09-28 and notice date 2025-09-26. Scope: standard OpenAI API.',
    ended_at: '2026-09-28',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists babbage-002 in its past API deprecations, with a shutdown date of 2026-09-28 and notice date 2025-09-26. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000053',
        record_id: 'atha_000049',
        date: '2026-09-28',
        type: 'model_retired',
        title: 'babbage-002 standard API shutdown',
        description: 'OpenAI lists babbage-002 in its past API deprecations, with a shutdown date of 2026-09-28 and notice date 2025-09-26. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000054'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000054',
        record_id: 'atha_000049',
        event_id: 'atha_event_000053',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-17',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Sep 28, 2026**                                                                             | `babbage-002`                                                                                                                                                                                         | `gpt-5.6-terra`                                                                                       | Sep 26, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-17',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000050',
    slug: 'openai-gpt-5-2-chat-latest',
    name: 'gpt-5.2-chat-latest',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5.2-chat-latest in its past API deprecations, with a shutdown date of 2026-08-10 and notice date 2026-05-08. Scope: standard OpenAI API.',
    ended_at: '2026-08-10',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5.2-chat-latest in its past API deprecations, with a shutdown date of 2026-08-10 and notice date 2026-05-08. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000054',
        record_id: 'atha_000050',
        date: '2026-08-10',
        type: 'model_retired',
        title: 'gpt-5.2-chat-latest standard API shutdown',
        description: 'OpenAI lists gpt-5.2-chat-latest in its past API deprecations, with a shutdown date of 2026-08-10 and notice date 2026-05-08. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000055'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000055',
        record_id: 'atha_000050',
        event_id: 'atha_event_000054',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-17',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Aug 10, 2026**                                                                             | <a id="2026-05-08-gpt-52-chat-latest-and-gpt-53-chat-latest-model-snapshots"></a>`gpt-5.2-chat-latest`                                                                                          | `gpt-5.6-sol`                                                                                         | May 8, 2026  |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-17',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000051',
    slug: 'openai-gpt-5-3-chat-latest',
    name: 'gpt-5.3-chat-latest',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5.3-chat-latest in its past API deprecations, with a shutdown date of 2026-08-10 and notice date 2026-05-08. Scope: standard OpenAI API.',
    ended_at: '2026-08-10',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5.3-chat-latest in its past API deprecations, with a shutdown date of 2026-08-10 and notice date 2026-05-08. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000055',
        record_id: 'atha_000051',
        date: '2026-08-10',
        type: 'model_retired',
        title: 'gpt-5.3-chat-latest standard API shutdown',
        description: 'OpenAI lists gpt-5.3-chat-latest in its past API deprecations, with a shutdown date of 2026-08-10 and notice date 2026-05-08. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000056'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000056',
        record_id: 'atha_000051',
        event_id: 'atha_event_000055',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-17',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Aug 10, 2026**                                                                             | `gpt-5.3-chat-latest`                                                                                                                                                                                 | `gpt-5.6-sol`                                                                                         | May 8, 2026  |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-17',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000052',
    slug: 'openai-computer-use-preview',
    name: 'computer-use-preview',
    aliases: [
      'computer-use-preview-2025-03-11'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists computer-use-preview-2025-03-11, computer-use-preview in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists computer-use-preview-2025-03-11, computer-use-preview in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000056',
        record_id: 'atha_000052',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'computer-use-preview standard API shutdown',
        description: 'OpenAI lists computer-use-preview-2025-03-11, computer-use-preview in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000057'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000057',
        record_id: 'atha_000052',
        event_id: 'atha_event_000056',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-17',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | <a id="2026-04-22-legacy-gpt-model-snapshots-july-2026-shutdown"></a>`computer-use-preview-2025-03-11`, `computer-use-preview`                                                                  | `gpt-5.6-terra`                                                                                       | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-17',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000053',
    slug: 'openai-gpt-4o-mini-search-preview-2025-03-11',
    name: 'gpt-4o-mini-search-preview-2025-03-11',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4o-mini-search-preview-2025-03-11 in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4o-mini-search-preview-2025-03-11 in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000057',
        record_id: 'atha_000053',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'gpt-4o-mini-search-preview-2025-03-11 standard API shutdown',
        description: 'OpenAI lists gpt-4o-mini-search-preview-2025-03-11 in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000058'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000058',
        record_id: 'atha_000053',
        event_id: 'atha_event_000057',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-17',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | `gpt-4o-mini-search-preview-2025-03-11`                                                                                                                                                               | `gpt-5.6-terra`                                                                                       | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-17',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000054',
    slug: 'openai-gpt-4o-search-preview-2025-03-11',
    name: 'gpt-4o-search-preview-2025-03-11',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4o-search-preview-2025-03-11 in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4o-search-preview-2025-03-11 in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000058',
        record_id: 'atha_000054',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'gpt-4o-search-preview-2025-03-11 standard API shutdown',
        description: 'OpenAI lists gpt-4o-search-preview-2025-03-11 in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000059'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000059',
        record_id: 'atha_000054',
        event_id: 'atha_event_000058',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-17',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | `gpt-4o-search-preview-2025-03-11`                                                                                                                                                                    | `gpt-5.6-terra`                                                                                       | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-17',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000055',
    slug: 'openai-gpt-5-chat-latest',
    name: 'gpt-5-chat-latest',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5-chat-latest in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5-chat-latest in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000059',
        record_id: 'atha_000055',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'gpt-5-chat-latest standard API shutdown',
        description: 'OpenAI lists gpt-5-chat-latest in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000060'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000060',
        record_id: 'atha_000055',
        event_id: 'atha_event_000059',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-17',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | `gpt-5-chat-latest`                                                                                                                                                                                   | `gpt-5.6-sol`                                                                                         | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-17',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000056',
    slug: 'openai-gpt-5-codex',
    name: 'gpt-5-codex',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5-codex in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5-codex in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000060',
        record_id: 'atha_000056',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'gpt-5-codex standard API shutdown',
        description: 'OpenAI lists gpt-5-codex in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000061'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000061',
        record_id: 'atha_000056',
        event_id: 'atha_event_000060',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-17',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | `gpt-5-codex`                                                                                                                                                                                         | `gpt-5.6-sol`                                                                                         | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-17',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000057',
    slug: 'openai-gpt-5-1-chat-latest',
    name: 'gpt-5.1-chat-latest',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5.1-chat-latest in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5.1-chat-latest in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000061',
        record_id: 'atha_000057',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'gpt-5.1-chat-latest standard API shutdown',
        description: 'OpenAI lists gpt-5.1-chat-latest in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000062'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000062',
        record_id: 'atha_000057',
        event_id: 'atha_event_000061',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-17',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | `gpt-5.1-chat-latest`                                                                                                                                                                                 | `gpt-5.6-sol`                                                                                         | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-17',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000058',
    slug: 'openai-gpt-5-1-codex',
    name: 'gpt-5.1-codex',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5.1-codex in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5.1-codex in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000062',
        record_id: 'atha_000058',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'gpt-5.1-codex standard API shutdown',
        description: 'OpenAI lists gpt-5.1-codex in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000063'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000063',
        record_id: 'atha_000058',
        event_id: 'atha_event_000062',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-17',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | `gpt-5.1-codex`                                                                                                                                                                                       | `gpt-5.6-sol`                                                                                         | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-17',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000059',
    slug: 'openai-gpt-5-1-codex-max',
    name: 'gpt-5.1-codex-max',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5.1-codex-max in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5.1-codex-max in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000063',
        record_id: 'atha_000059',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'gpt-5.1-codex-max standard API shutdown',
        description: 'OpenAI lists gpt-5.1-codex-max in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000064'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000064',
        record_id: 'atha_000059',
        event_id: 'atha_event_000063',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-17',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | `gpt-5.1-codex-max`                                                                                                                                                                                   | `gpt-5.6-sol`                                                                                         | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-17',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000060',
    slug: 'openai-gpt-5-1-codex-mini',
    name: 'gpt-5.1-codex-mini',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5.1-codex-mini in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5.1-codex-mini in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000064',
        record_id: 'atha_000060',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'gpt-5.1-codex-mini standard API shutdown',
        description: 'OpenAI lists gpt-5.1-codex-mini in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000065'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000065',
        record_id: 'atha_000060',
        event_id: 'atha_event_000064',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-17',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | `gpt-5.1-codex-mini`                                                                                                                                                                                  | `gpt-5.6-terra`                                                                                       | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-17',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000061',
    slug: 'openai-gpt-audio-mini-2025-10-06',
    name: 'gpt-audio-mini-2025-10-06',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-audio-mini-2025-10-06 in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-audio-mini-2025-10-06 in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000065',
        record_id: 'atha_000061',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'gpt-audio-mini-2025-10-06 standard API shutdown',
        description: 'OpenAI lists gpt-audio-mini-2025-10-06 in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000066'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000066',
        record_id: 'atha_000061',
        event_id: 'atha_event_000065',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-18',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | `gpt-audio-mini-2025-10-06`                                                                                                                                                                           | `gpt-audio-1.5`                                                                                       | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-18',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000062',
    slug: 'openai-gpt-realtime-mini-2025-10-06',
    name: 'gpt-realtime-mini-2025-10-06',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-realtime-mini-2025-10-06 in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-realtime-mini-2025-10-06 in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000066',
        record_id: 'atha_000062',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'gpt-realtime-mini-2025-10-06 standard API shutdown',
        description: 'OpenAI lists gpt-realtime-mini-2025-10-06 in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000067'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000067',
        record_id: 'atha_000062',
        event_id: 'atha_event_000066',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-18',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | `gpt-realtime-mini-2025-10-06`                                                                                                                                                                        | `gpt-realtime-2.1-mini`                                                                               | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-18',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000063',
    slug: 'openai-o3-deep-research',
    name: 'o3-deep-research',
    aliases: [
      'o3-deep-research-2025-06-26'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists o3-deep-research-2025-06-26, o3-deep-research in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists o3-deep-research-2025-06-26, o3-deep-research in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000067',
        record_id: 'atha_000063',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'o3-deep-research standard API shutdown',
        description: 'OpenAI lists o3-deep-research-2025-06-26, o3-deep-research in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000068'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000068',
        record_id: 'atha_000063',
        event_id: 'atha_event_000067',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-18',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | `o3-deep-research-2025-06-26`, `o3-deep-research`                                                                                                                                                     | `gpt-5.6-sol`                                                                                         | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-18',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000064',
    slug: 'openai-o4-mini-deep-research',
    name: 'o4-mini-deep-research',
    aliases: [
      'o4-mini-deep-research-2025-06-26'
    ],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists o4-mini-deep-research-2025-06-26, o4-mini-deep-research in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists o4-mini-deep-research-2025-06-26, o4-mini-deep-research in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000068',
        record_id: 'atha_000064',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'o4-mini-deep-research standard API shutdown',
        description: 'OpenAI lists o4-mini-deep-research-2025-06-26, o4-mini-deep-research in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000069'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000069',
        record_id: 'atha_000064',
        event_id: 'atha_event_000068',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-18',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | `o4-mini-deep-research-2025-06-26`, `o4-mini-deep-research`                                                                                                                                           | `gpt-5.6-sol`                                                                                         | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-18',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000065',
    slug: 'openai-gpt-5-2-codex',
    name: 'gpt-5.2-codex',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-5.2-codex in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    ended_at: '2026-07-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-5.2-codex in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000069',
        record_id: 'atha_000065',
        date: '2026-07-23',
        type: 'model_retired',
        title: 'gpt-5.2-codex standard API shutdown',
        description: 'OpenAI lists gpt-5.2-codex in its past API deprecations, with a shutdown date of 2026-07-23 and notice date 2026-04-22. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000070'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000070',
        record_id: 'atha_000065',
        event_id: 'atha_event_000069',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-18',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 23, 2026**                                                                             | `gpt-5.2-codex`                                                                                                                                                                                       | `gpt-5.6-sol`                                                                                         | Apr 22, 2026 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-18',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000066',
    slug: 'openai-gpt-4o-realtime-preview',
    name: 'gpt-4o-realtime-preview',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4o-realtime-preview in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
    ended_at: '2026-05-07',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4o-realtime-preview in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000070',
        record_id: 'atha_000066',
        date: '2026-05-07',
        type: 'model_retired',
        title: 'gpt-4o-realtime-preview standard API shutdown',
        description: 'OpenAI lists gpt-4o-realtime-preview in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000071'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000071',
        record_id: 'atha_000066',
        event_id: 'atha_event_000070',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-18',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **May 7, 2026**                                                                              | <a id="2025-09-15-gpt-4o-realtime-preview-models"></a>`gpt-4o-realtime-preview`                                                                                                                 | `gpt-realtime-1.5`                                                                                    | Sep 15, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-18',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000067',
    slug: 'openai-gpt-4o-realtime-preview-2025-06-03',
    name: 'gpt-4o-realtime-preview-2025-06-03',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4o-realtime-preview-2025-06-03 in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
    ended_at: '2026-05-07',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4o-realtime-preview-2025-06-03 in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000071',
        record_id: 'atha_000067',
        date: '2026-05-07',
        type: 'model_retired',
        title: 'gpt-4o-realtime-preview-2025-06-03 standard API shutdown',
        description: 'OpenAI lists gpt-4o-realtime-preview-2025-06-03 in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000072'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000072',
        record_id: 'atha_000067',
        event_id: 'atha_event_000071',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-18',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **May 7, 2026**                                                                              | `gpt-4o-realtime-preview-2025-06-03`                                                                                                                                                                  | `gpt-realtime-1.5`                                                                                    | Sep 15, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-18',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000068',
    slug: 'openai-gpt-4o-realtime-preview-2024-12-17',
    name: 'gpt-4o-realtime-preview-2024-12-17',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4o-realtime-preview-2024-12-17 in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
    ended_at: '2026-05-07',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4o-realtime-preview-2024-12-17 in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000072',
        record_id: 'atha_000068',
        date: '2026-05-07',
        type: 'model_retired',
        title: 'gpt-4o-realtime-preview-2024-12-17 standard API shutdown',
        description: 'OpenAI lists gpt-4o-realtime-preview-2024-12-17 in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000073'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000073',
        record_id: 'atha_000068',
        event_id: 'atha_event_000072',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-18',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **May 7, 2026**                                                                              | `gpt-4o-realtime-preview-2024-12-17`                                                                                                                                                                  | `gpt-realtime-1.5`                                                                                    | Sep 15, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-18',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000069',
    slug: 'openai-gpt-4o-mini-realtime-preview',
    name: 'gpt-4o-mini-realtime-preview',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4o-mini-realtime-preview in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
    ended_at: '2026-05-07',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4o-mini-realtime-preview in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000073',
        record_id: 'atha_000069',
        date: '2026-05-07',
        type: 'model_retired',
        title: 'gpt-4o-mini-realtime-preview standard API shutdown',
        description: 'OpenAI lists gpt-4o-mini-realtime-preview in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000074'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000074',
        record_id: 'atha_000069',
        event_id: 'atha_event_000073',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-18',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **May 7, 2026**                                                                              | `gpt-4o-mini-realtime-preview`                                                                                                                                                                        | `gpt-realtime-mini`                                                                                   | Sep 15, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-18',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000070',
    slug: 'openai-gpt-4o-audio-preview',
    name: 'gpt-4o-audio-preview',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4o-audio-preview in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
    ended_at: '2026-05-07',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4o-audio-preview in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000074',
        record_id: 'atha_000070',
        date: '2026-05-07',
        type: 'model_retired',
        title: 'gpt-4o-audio-preview standard API shutdown',
        description: 'OpenAI lists gpt-4o-audio-preview in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000075'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000075',
        record_id: 'atha_000070',
        event_id: 'atha_event_000074',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-18',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **May 7, 2026**                                                                              | `gpt-4o-audio-preview`                                                                                                                                                                                | `gpt-audio-1.5`                                                                                       | Sep 15, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-18',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000071',
    slug: 'openai-gpt-4o-mini-audio-preview',
    name: 'gpt-4o-mini-audio-preview',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4o-mini-audio-preview in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
    ended_at: '2026-05-07',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4o-mini-audio-preview in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000075',
        record_id: 'atha_000071',
        date: '2026-05-07',
        type: 'model_retired',
        title: 'gpt-4o-mini-audio-preview standard API shutdown',
        description: 'OpenAI lists gpt-4o-mini-audio-preview in its past API deprecations, with a shutdown date of 2026-05-07 and notice date 2025-09-15. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000076'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000076',
        record_id: 'atha_000071',
        event_id: 'atha_event_000075',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-18',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **May 7, 2026**                                                                              | `gpt-4o-mini-audio-preview`                                                                                                                                                                           | `gpt-audio-mini`                                                                                      | Sep 15, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-18',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000072',
    slug: 'openai-gpt-4-0314',
    name: 'gpt-4-0314',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4-0314 in its past API deprecations, with a shutdown date of 2026-03-26 and notice date 2025-09-26. Scope: standard OpenAI API.',
    ended_at: '2026-03-26',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4-0314 in its past API deprecations, with a shutdown date of 2026-03-26 and notice date 2025-09-26. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000076',
        record_id: 'atha_000072',
        date: '2026-03-26',
        type: 'model_retired',
        title: 'gpt-4-0314 standard API shutdown',
        description: 'OpenAI lists gpt-4-0314 in its past API deprecations, with a shutdown date of 2026-03-26 and notice date 2025-09-26. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000077'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000077',
        record_id: 'atha_000072',
        event_id: 'atha_event_000076',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-18',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Mar 26, 2026**                                                                             | <a id="2025-09-26-legacy-gpt-model-snapshots-march-2026-shutdown"></a>`gpt-4-0314`                                                                                                              | `gpt-5`, or `gpt-4.1` for latency-sensitive tasks that don\'t require reasoning                        | Sep 26, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-18',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000073',
    slug: 'openai-chatgpt-4o-latest',
    name: 'chatgpt-4o-latest',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists chatgpt-4o-latest in its past API deprecations, with a shutdown date of 2026-02-17 and notice date 2025-11-18. Scope: standard OpenAI API.',
    ended_at: '2026-02-17',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists chatgpt-4o-latest in its past API deprecations, with a shutdown date of 2026-02-17 and notice date 2025-11-18. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000077',
        record_id: 'atha_000073',
        date: '2026-02-17',
        type: 'model_retired',
        title: 'chatgpt-4o-latest standard API shutdown',
        description: 'OpenAI lists chatgpt-4o-latest in its past API deprecations, with a shutdown date of 2026-02-17 and notice date 2025-11-18. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000078'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000078',
        record_id: 'atha_000073',
        event_id: 'atha_event_000077',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-19',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Feb 17, 2026**                                                                             | <a id="2025-11-18-chatgpt-4o-latest-snapshot"></a>`chatgpt-4o-latest`                                                                                                                           | `gpt-5.1-chat-latest`                                                                                 | Nov 18, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-19',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000074',
    slug: 'openai-codex-mini-latest',
    name: 'codex-mini-latest',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists codex-mini-latest in its past API deprecations, with a shutdown date of 2026-02-12 and notice date 2025-11-17. Scope: standard OpenAI API.',
    ended_at: '2026-02-12',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists codex-mini-latest in its past API deprecations, with a shutdown date of 2026-02-12 and notice date 2025-11-17. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000078',
        record_id: 'atha_000074',
        date: '2026-02-12',
        type: 'model_retired',
        title: 'codex-mini-latest standard API shutdown',
        description: 'OpenAI lists codex-mini-latest in its past API deprecations, with a shutdown date of 2026-02-12 and notice date 2025-11-17. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000079'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000079',
        record_id: 'atha_000074',
        event_id: 'atha_event_000078',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-19',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Feb 12, 2026**                                                                             | <a id="2025-11-17-codex-mini-latest-model-snapshot"></a>`codex-mini-latest`                                                                                                                     | `gpt-5-codex-mini`                                                                                    | Nov 17, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-19',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000075',
    slug: 'openai-text-moderation-007',
    name: 'text-moderation-007',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists text-moderation-007 in its past API deprecations, with a shutdown date of 2025-10-27 and notice date 2025-04-28. Scope: standard OpenAI API.',
    ended_at: '2025-10-27',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists text-moderation-007 in its past API deprecations, with a shutdown date of 2025-10-27 and notice date 2025-04-28. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000079',
        record_id: 'atha_000075',
        date: '2025-10-27',
        type: 'model_retired',
        title: 'text-moderation-007 standard API shutdown',
        description: 'OpenAI lists text-moderation-007 in its past API deprecations, with a shutdown date of 2025-10-27 and notice date 2025-04-28. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000080'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000080',
        record_id: 'atha_000075',
        event_id: 'atha_event_000079',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-19',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 27, 2025**                                                                             | <a id="2025-04-28-text-moderation"></a>`text-moderation-007`                                                                                                                                    | `omni-moderation`                                                                                     | Apr 28, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-19',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000076',
    slug: 'openai-text-moderation-stable',
    name: 'text-moderation-stable',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists text-moderation-stable in its past API deprecations, with a shutdown date of 2025-10-27 and notice date 2025-04-28. Scope: standard OpenAI API.',
    ended_at: '2025-10-27',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists text-moderation-stable in its past API deprecations, with a shutdown date of 2025-10-27 and notice date 2025-04-28. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000080',
        record_id: 'atha_000076',
        date: '2025-10-27',
        type: 'model_retired',
        title: 'text-moderation-stable standard API shutdown',
        description: 'OpenAI lists text-moderation-stable in its past API deprecations, with a shutdown date of 2025-10-27 and notice date 2025-04-28. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000081'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000081',
        record_id: 'atha_000076',
        event_id: 'atha_event_000080',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-19',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 27, 2025**                                                                             | `text-moderation-stable`                                                                                                                                                                              | `omni-moderation`                                                                                     | Apr 28, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-19',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000077',
    slug: 'openai-text-moderation-latest',
    name: 'text-moderation-latest',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists text-moderation-latest in its past API deprecations, with a shutdown date of 2025-10-27 and notice date 2025-04-28. Scope: standard OpenAI API.',
    ended_at: '2025-10-27',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists text-moderation-latest in its past API deprecations, with a shutdown date of 2025-10-27 and notice date 2025-04-28. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000081',
        record_id: 'atha_000077',
        date: '2025-10-27',
        type: 'model_retired',
        title: 'text-moderation-latest standard API shutdown',
        description: 'OpenAI lists text-moderation-latest in its past API deprecations, with a shutdown date of 2025-10-27 and notice date 2025-04-28. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000082'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000082',
        record_id: 'atha_000077',
        event_id: 'atha_event_000081',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-19',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 27, 2025**                                                                             | `text-moderation-latest`                                                                                                                                                                              | `omni-moderation`                                                                                     | Apr 28, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-19',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000078',
    slug: 'openai-o1-mini',
    name: 'o1-mini',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists o1-mini in its past API deprecations, with a shutdown date of 2025-10-27 and notice date 2025-04-28. Scope: standard OpenAI API.',
    ended_at: '2025-10-27',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists o1-mini in its past API deprecations, with a shutdown date of 2025-10-27 and notice date 2025-04-28. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000082',
        record_id: 'atha_000078',
        date: '2025-10-27',
        type: 'model_retired',
        title: 'o1-mini standard API shutdown',
        description: 'OpenAI lists o1-mini in its past API deprecations, with a shutdown date of 2025-10-27 and notice date 2025-04-28. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000083'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000083',
        record_id: 'atha_000078',
        event_id: 'atha_event_000082',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-19',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 27, 2025**                                                                             | `o1-mini`                                                                                                                                                                                             | `o4-mini`                                                                                             | Apr 28, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-19',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000079',
    slug: 'openai-gpt-4o-realtime-preview-2024-10-01',
    name: 'gpt-4o-realtime-preview-2024-10-01',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4o-realtime-preview-2024-10-01 in its past API deprecations, with a shutdown date of 2025-10-10 and notice date 2025-06-10. Scope: standard OpenAI API.',
    ended_at: '2025-10-10',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4o-realtime-preview-2024-10-01 in its past API deprecations, with a shutdown date of 2025-10-10 and notice date 2025-06-10. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000083',
        record_id: 'atha_000079',
        date: '2025-10-10',
        type: 'model_retired',
        title: 'gpt-4o-realtime-preview-2024-10-01 standard API shutdown',
        description: 'OpenAI lists gpt-4o-realtime-preview-2024-10-01 in its past API deprecations, with a shutdown date of 2025-10-10 and notice date 2025-06-10. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000084'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000084',
        record_id: 'atha_000079',
        event_id: 'atha_event_000083',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-19',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 10, 2025**                                                                             | <a id="2025-06-10-gpt-4o-realtime-preview-2024-10-01"></a>`gpt-4o-realtime-preview-2024-10-01`                                                                                                  | `gpt-realtime-1.5`                                                                                    | Jun 10, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-19',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000080',
    slug: 'openai-gpt-4o-audio-preview-2024-10-01',
    name: 'gpt-4o-audio-preview-2024-10-01',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4o-audio-preview-2024-10-01 in its past API deprecations, with a shutdown date of 2025-10-10 and notice date 2025-06-10. Scope: standard OpenAI API.',
    ended_at: '2025-10-10',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4o-audio-preview-2024-10-01 in its past API deprecations, with a shutdown date of 2025-10-10 and notice date 2025-06-10. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000084',
        record_id: 'atha_000080',
        date: '2025-10-10',
        type: 'model_retired',
        title: 'gpt-4o-audio-preview-2024-10-01 standard API shutdown',
        description: 'OpenAI lists gpt-4o-audio-preview-2024-10-01 in its past API deprecations, with a shutdown date of 2025-10-10 and notice date 2025-06-10. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000085'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000085',
        record_id: 'atha_000080',
        event_id: 'atha_event_000084',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-19',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Oct 10, 2025**                                                                             | <a id="2025-06-10-gpt-4o-audio-preview-2024-10-01"></a>`gpt-4o-audio-preview-2024-10-01`                                                                                                        | `gpt-audio-1.5`                                                                                       | Jun 10, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-19',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000081',
    slug: 'openai-o1-preview',
    name: 'o1-preview',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists o1-preview in its past API deprecations, with a shutdown date of 2025-07-28 and notice date 2025-04-28. Scope: standard OpenAI API.',
    ended_at: '2025-07-28',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists o1-preview in its past API deprecations, with a shutdown date of 2025-07-28 and notice date 2025-04-28. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000085',
        record_id: 'atha_000081',
        date: '2025-07-28',
        type: 'model_retired',
        title: 'o1-preview standard API shutdown',
        description: 'OpenAI lists o1-preview in its past API deprecations, with a shutdown date of 2025-07-28 and notice date 2025-04-28. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000086'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000086',
        record_id: 'atha_000081',
        event_id: 'atha_event_000085',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-19',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 28, 2025**                                                                             | <a id="2025-04-28-o1-preview-and-o1-mini"></a>`o1-preview`                                                                                                                                      | `o3`                                                                                                  | Apr 28, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-19',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000082',
    slug: 'openai-gpt-4-5-preview',
    name: 'gpt-4.5-preview',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists gpt-4.5-preview in its past API deprecations, with a shutdown date of 2025-07-14 and notice date 2025-04-14. Scope: standard OpenAI API.',
    ended_at: '2025-07-14',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists gpt-4.5-preview in its past API deprecations, with a shutdown date of 2025-07-14 and notice date 2025-04-14. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000086',
        record_id: 'atha_000082',
        date: '2025-07-14',
        type: 'model_retired',
        title: 'gpt-4.5-preview standard API shutdown',
        description: 'OpenAI lists gpt-4.5-preview in its past API deprecations, with a shutdown date of 2025-07-14 and notice date 2025-04-14. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000087'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000087',
        record_id: 'atha_000082',
        event_id: 'atha_event_000086',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-19',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jul 14, 2025**                                                                             | <a id="2025-04-14-gpt-45-preview"></a>`gpt-4.5-preview`                                                                                                                                         | `gpt-4.1`                                                                                             | Apr 14, 2025 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-19',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000083',
    slug: 'openai-text-davinci-edit-001',
    name: 'text-davinci-edit-001',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists text-davinci-edit-001 in its past API deprecations, with a shutdown date of 2024-01-04 and notice date 2023-07-06. Scope: standard OpenAI API.',
    ended_at: '2024-01-04',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists text-davinci-edit-001 in its past API deprecations, with a shutdown date of 2024-01-04 and notice date 2023-07-06. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000087',
        record_id: 'atha_000083',
        date: '2024-01-04',
        type: 'model_retired',
        title: 'text-davinci-edit-001 standard API shutdown',
        description: 'OpenAI lists text-davinci-edit-001 in its past API deprecations, with a shutdown date of 2024-01-04 and notice date 2023-07-06. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000088'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000088',
        record_id: 'atha_000083',
        event_id: 'atha_event_000087',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-19',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jan 4, 2024**                                                                              | <a id="edit-models--endpoint"></a>`text-davinci-edit-001`                                                                                                                                       | `gpt-4o`                                                                                              | Jul 6, 2023  |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-19',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000084',
    slug: 'openai-code-davinci-edit-001',
    name: 'code-davinci-edit-001',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists code-davinci-edit-001 in its past API deprecations, with a shutdown date of 2024-01-04 and notice date 2023-07-06. Scope: standard OpenAI API.',
    ended_at: '2024-01-04',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists code-davinci-edit-001 in its past API deprecations, with a shutdown date of 2024-01-04 and notice date 2023-07-06. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000088',
        record_id: 'atha_000084',
        date: '2024-01-04',
        type: 'model_retired',
        title: 'code-davinci-edit-001 standard API shutdown',
        description: 'OpenAI lists code-davinci-edit-001 in its past API deprecations, with a shutdown date of 2024-01-04 and notice date 2023-07-06. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000089'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000089',
        record_id: 'atha_000084',
        event_id: 'atha_event_000088',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-19',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Jan 4, 2024**                                                                              | `code-davinci-edit-001`                                                                                                                                                                               | `gpt-4o`                                                                                              | Jul 6, 2023  |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-19',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  },
  {
    id: 'atha_000085',
    slug: 'openai-code-davinci-001',
    name: 'code-davinci-001',
    aliases: [],
    entity_type: 'model',
    category: [
      'api_model_infra'
    ],
    operator: 'OpenAI',
    country: 'United States',
    status: 'retired',
    current_state: 'OpenAI lists code-davinci-001 in its past API deprecations, with a shutdown date of 2023-03-23 and notice date 2023-03-20. Scope: standard OpenAI API.',
    ended_at: '2023-03-23',
    last_known_url: 'https://developers.openai.com/api/docs/deprecations',
    current_url_status: 'live_verified',
    summary: 'OpenAI lists code-davinci-001 in its past API deprecations, with a shutdown date of 2023-03-23 and notice date 2023-03-20. Scope: standard OpenAI API.',
    confidence: 'high',
    events: [
      {
        id: 'atha_event_000089',
        record_id: 'atha_000085',
        date: '2023-03-23',
        type: 'model_retired',
        title: 'code-davinci-001 standard API shutdown',
        description: 'OpenAI lists code-davinci-001 in its past API deprecations, with a shutdown date of 2023-03-23 and notice date 2023-03-20. Scope: standard OpenAI API.',
        evidence_ids: [
          'atha_evidence_000090'
        ],
        confidence: 'high'
      }
    ],
    evidence: [
      {
        id: 'atha_evidence_000090',
        record_id: 'atha_000085',
        event_id: 'atha_event_000089',
        title: 'OpenAI API deprecations',
        url: 'https://developers.openai.com/api/docs/deprecations.md',
        source_type: 'official_docs',
        publisher: 'OpenAI',
        accessed_at: '2026-12-19',
        supports: [
          'model_retired',
          'current_state',
          'operator_statement'
        ],
        reliability: 'high',
        notes: 'Official source excerpt: | **Mar 23, 2023**                                                                             | `code-davinci-001`                                                                                                                                                                                    | `gpt-4o`                                                                                              | Mar 20, 2023 |'
      }
    ],
    related_records: [],
    last_reviewed_at: '2026-12-19',
    known_unknowns: [
      'Scope is standard API; dedicated capacity may differ.'
    ]
  }
];
