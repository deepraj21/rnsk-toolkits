// @ts-nocheck
import { perplexityAnswerQuestion } from './answer-question.js';
import { perplexitySearchWeb } from './search-web.js';
import { perplexityFetchPageContent } from './fetch-page-content.js';
import { perplexityRunDecisions } from './run-decisions.js';
import { perplexityCreateEmbeddings } from './create-embeddings.js';
import { perplexityListModels } from './list-models.js';
import { perplexityCreateMonitor } from './create-monitor.js';
import { perplexityListMonitors } from './list-monitors.js';
import { perplexityGetMonitor } from './get-monitor.js';
import { perplexityUpdateMonitor } from './update-monitor.js';
import { perplexityRunMonitor } from './run-monitor.js';
import { perplexityPauseMonitor } from './pause-monitor.js';
import { perplexityResumeMonitor } from './resume-monitor.js';
import { perplexityDeleteMonitor } from './delete-monitor.js';
import { perplexityListMonitorRuns } from './list-monitor-runs.js';

export {
  perplexityAnswerQuestion,
  perplexitySearchWeb,
  perplexityFetchPageContent,
  perplexityRunDecisions,
  perplexityCreateEmbeddings,
  perplexityListModels,
  perplexityCreateMonitor,
  perplexityListMonitors,
  perplexityGetMonitor,
  perplexityUpdateMonitor,
  perplexityRunMonitor,
  perplexityPauseMonitor,
  perplexityResumeMonitor,
  perplexityDeleteMonitor,
  perplexityListMonitorRuns,
};

export const perplexityTools = [
  {
    name: 'perplexityAnswerQuestion',
    description: perplexityAnswerQuestion.description!,
    tool: perplexityAnswerQuestion,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'read' as const,
    keywords: ['research', 'citations', 'sonar', 'chat', 'deep research'],
  },
  {
    name: 'perplexitySearchWeb',
    description: perplexitySearchWeb.description!,
    tool: perplexitySearchWeb,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'read' as const,
    keywords: ['internet', 'serp', 'lookup', 'news', 'sources'],
  },
  {
    name: 'perplexityFetchPageContent',
    description: perplexityFetchPageContent.description!,
    tool: perplexityFetchPageContent,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'read' as const,
    keywords: ['scrape', 'reader', 'markdown', 'extract', 'article'],
  },
  {
    name: 'perplexityRunDecisions',
    description: perplexityRunDecisions.description!,
    tool: perplexityRunDecisions,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'read' as const,
    keywords: ['classify', 'classification', 'probability', 'yes no', 'sentiment'],
  },
  {
    name: 'perplexityCreateEmbeddings',
    description: perplexityCreateEmbeddings.description!,
    tool: perplexityCreateEmbeddings,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'read' as const,
    keywords: ['vector', 'vectors', 'rag', 'semantic', 'similarity'],
  },
  {
    name: 'perplexityListModels',
    description: perplexityListModels.description!,
    tool: perplexityListModels,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'read' as const,
    keywords: ['catalog', 'sonar', 'gpt', 'claude', 'available'],
  },
  {
    name: 'perplexityCreateMonitor',
    description: perplexityCreateMonitor.description!,
    tool: perplexityCreateMonitor,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'write' as const,
    keywords: ['schedule', 'scheduled', 'watch', 'tracking', 'alerts'],
  },
  {
    name: 'perplexityListMonitors',
    description: perplexityListMonitors.description!,
    tool: perplexityListMonitors,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'read' as const,
    keywords: ['schedule', 'watch', 'tracking', 'jobs'],
  },
  {
    name: 'perplexityGetMonitor',
    description: perplexityGetMonitor.description!,
    tool: perplexityGetMonitor,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'read' as const,
    keywords: ['status', 'schedule', 'config', 'watch'],
  },
  {
    name: 'perplexityUpdateMonitor',
    description: perplexityUpdateMonitor.description!,
    tool: perplexityUpdateMonitor,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'write' as const,
    keywords: ['reschedule', 'interval', 'goal', 'rename'],
  },
  {
    name: 'perplexityRunMonitor',
    description: perplexityRunMonitor.description!,
    tool: perplexityRunMonitor,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'write' as const,
    keywords: ['trigger', 'manual', 'run now', 'execute'],
  },
  {
    name: 'perplexityPauseMonitor',
    description: perplexityPauseMonitor.description!,
    tool: perplexityPauseMonitor,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'write' as const,
    keywords: ['stop', 'disable', 'halt'],
  },
  {
    name: 'perplexityResumeMonitor',
    description: perplexityResumeMonitor.description!,
    tool: perplexityResumeMonitor,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'write' as const,
    keywords: ['start', 'enable', 'restart'],
  },
  {
    name: 'perplexityDeleteMonitor',
    description: perplexityDeleteMonitor.description!,
    tool: perplexityDeleteMonitor,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'delete' as const,
    keywords: ['remove', 'destroy', 'cleanup'],
  },
  {
    name: 'perplexityListMonitorRuns',
    description: perplexityListMonitorRuns.description!,
    tool: perplexityListMonitorRuns,
    requiredAuth: 'perplexityApiKey' as const,
    scope: 'read' as const,
    keywords: ['history', 'results', 'findings', 'changes'],
  },
];
