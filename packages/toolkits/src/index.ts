// Must stay the first import: nothing else in src/ pulls in schema-helpers.ts, so
// it is only discovered via the tsconfig include glob and would otherwise be
// type-checked after every toolkit manifest. The compiler's shared type-relation
// cache (16M entry cap) is saturated by the full toolkit set, so files checked
// late in program order can fail with TS2859 "Excessive complexity comparing
// types". Importing it here checks it first, while the cache is still empty.
import './core/schema-helpers.js';
import mathematics from './toolkits/mathematics/manifest.js';
import asana from './toolkits/asana/manifest.js';
import cloudinary from './toolkits/cloudinary/manifest.js';
import mongodb from './toolkits/mongodb/manifest.js';
import linear from './toolkits/linear/manifest.js';
import linkedin from './toolkits/linkedin/manifest.js';
import launchdarkly from './toolkits/launchdarkly/manifest.js';
import gmail from './toolkits/gmail/manifest.js';
import webSearch from './toolkits/web-search/manifest.js';
import github from './toolkits/github/manifest.js';
import notion from './toolkits/notion/manifest.js';
import googleCalendar from './toolkits/google-calendar/manifest.js';
import googleSheets from './toolkits/google-sheets/manifest.js';
import googleDrive from './toolkits/google-drive/manifest.js';
import googleDocs from './toolkits/google-docs/manifest.js';
import googleMaps from './toolkits/google-maps/manifest.js';
import googlePhotos from './toolkits/google-photos/manifest.js';
import googleContacts from './toolkits/google-contacts/manifest.js';
import googleForms from './toolkits/google-forms/manifest.js';
import aws from './toolkits/aws/manifest.js';
import azure from './toolkits/azure/manifest.js';
import gcp from './toolkits/gcp/manifest.js';
import firebase from './toolkits/firebase/manifest.js';
import grafana from './toolkits/grafana/manifest.js';
import newRelic from './toolkits/new-relic/manifest.js';
import npm from './toolkits/npm/manifest.js';
import accuweather from './toolkits/accuweather/manifest.js';
import telegram from './toolkits/telegram/manifest.js';
import snowflake from './toolkits/snowflake/manifest.js';
import gumroad from './toolkits/gumroad/manifest.js';
import razorpay from './toolkits/razorpay/manifest.js';
import paypal from './toolkits/paypal/manifest.js';
import prometheus from './toolkits/prometheus/manifest.js';
import dockerHub from './toolkits/docker-hub/manifest.js';
import dribbble from './toolkits/dribbble/manifest.js';
import googleMeet from './toolkits/google-meet/manifest.js';
import googleSlides from './toolkits/google-slides/manifest.js';
import googleClassroom from './toolkits/google-classroom/manifest.js';
import googleTasks from './toolkits/google-tasks/manifest.js';
import googleSearchConsole from './toolkits/google-search-console/manifest.js';
import googleAnalytics from './toolkits/google-analytics/manifest.js';
import googleAds from './toolkits/google-ads/manifest.js';
import youtube from './toolkits/youtube/manifest.js';
import figma from './toolkits/figma/manifest.js';
import reddit from './toolkits/reddit/manifest.js';
import groww from './toolkits/groww/manifest.js';
import cloudflare from './toolkits/cloudflare/manifest.js';
import clickup from './toolkits/clickup/manifest.js';
import circleCi from './toolkits/circle-ci/manifest.js';
import slack from './toolkits/slack/manifest.js';
import discord from './toolkits/discord/manifest.js';
import docusign from './toolkits/docusign/manifest.js';
import confluence from './toolkits/confluence/manifest.js';
import convex from './toolkits/convex/manifest.js';
import datadog from './toolkits/datadog/manifest.js';
import bitbucket from './toolkits/bitbucket/manifest.js';
import gitlab from './toolkits/gitlab/manifest.js';
import huggingFace from './toolkits/hugging-face/manifest.js';
import hostinger from './toolkits/hostinger/manifest.js';
import hackerNews from './toolkits/hacker-news/manifest.js';
import jira from './toolkits/jira/manifest.js';
import jenkins from './toolkits/jenkins/manifest.js';
import harness from './toolkits/harness/manifest.js';
import hubspot from './toolkits/hubspot/manifest.js';
import dynatrace from './toolkits/dynatrace/manifest.js';
import airtable from './toolkits/airtable/manifest.js';
import stackOverflow from './toolkits/stack-overflow/manifest.js';
import pinterest from './toolkits/pinterest/manifest.js';
import pulumi from './toolkits/pulumi/manifest.js';
import terraform from './toolkits/terraform/manifest.js';
import neo4j from './toolkits/neo4j/manifest.js';
import neon from './toolkits/neon/manifest.js';
import kaggle from './toolkits/kaggle/manifest.js';
import kubernetes from './toolkits/kubernetes/manifest.js';
import devTo from './toolkits/dev-to/manifest.js';
import nasa from './toolkits/nasa/manifest.js';
import notebookLm from './toolkits/notebook-lm/manifest.js';
import vercel from './toolkits/vercel/manifest.js';
import vault from './toolkits/vault/manifest.js';
import zoho from './toolkits/zoho/manifest.js';
import wordpress from './toolkits/wordpress/manifest.js';
import wise from './toolkits/wise/manifest.js';
import wiz from './toolkits/wiz/manifest.js';
import servicenow from './toolkits/servicenow/manifest.js';
import sentry from './toolkits/sentry/manifest.js';
import salesforce from './toolkits/salesforce/manifest.js';
import sap from './toolkits/sap/manifest.js';
import shopify from './toolkits/shopify/manifest.js';
import postman from './toolkits/postman/manifest.js';
import powerBi from './toolkits/power-bi/manifest.js';
import splunk from './toolkits/splunk/manifest.js';
import stripe from './toolkits/stripe/manifest.js';
import supabase from './toolkits/supabase/manifest.js';
import coinbase from './toolkits/coinbase/manifest.js';
import digitalOcean from './toolkits/digital-ocean/manifest.js';
import pagerduty from './toolkits/pagerduty/manifest.js';
import x from './toolkits/x/manifest.js';
import cronJob from './toolkits/cron-job/manifest.js';
import crowdstrike from './toolkits/crowdstrike/manifest.js';
import ollama from './toolkits/ollama/manifest.js';
import okta from './toolkits/okta/manifest.js';
import openai from './toolkits/openai/manifest.js';
import intercom from './toolkits/intercom/manifest.js';
import whatsapp from './toolkits/whatsapp/manifest.js';
import workday from './toolkits/workday/manifest.js';
import make from './toolkits/make/manifest.js';
import jfrog from './toolkits/jfrog/manifest.js';
import databricks from './toolkits/databricks/manifest.js';
import kafka from './toolkits/kafka/manifest.js';
import rabbitmq from './toolkits/rabbitmq/manifest.js';
import redis from './toolkits/redis/manifest.js';
import resend from './toolkits/resend/manifest.js';
import outlook from './toolkits/outlook/manifest.js';
import teams from './toolkits/teams/manifest.js';
import twilio from './toolkits/twilio/manifest.js';
import onenote from './toolkits/onenote/manifest.js';
import sharepoint from './toolkits/sharepoint/manifest.js';
import synk from './toolkits/synk/manifest.js';
import argoCd from './toolkits/argo-cd/manifest.js';
import zendesk from './toolkits/zendesk/manifest.js';
import elastic from './toolkits/elastic/manifest.js';
import mermaid from './toolkits/mermaid/manifest.js';
import pinecone from './toolkits/pinecone/manifest.js';
import opsgenie from './toolkits/opsgenie/manifest.js';
import zoom from './toolkits/zoom/manifest.js';
import greenhouse from './toolkits/greenhouse/manifest.js';
import mailchimp from './toolkits/mailchimp/manifest.js';
import pipedrive from './toolkits/pipedrive/manifest.js';
import netlify from './toolkits/netlify/manifest.js';
import clerk from './toolkits/clerk/manifest.js';
import anthropic from './toolkits/anthropic/manifest.js';
import trello from './toolkits/trello/manifest.js';
import dropbox from './toolkits/dropbox/manifest.js';
import mistral from './toolkits/mistral/manifest.js';
import canva from './toolkits/canva/manifest.js';
import miro from './toolkits/miro/manifest.js';
import spotify from './toolkits/spotify/manifest.js';
import typeform from './toolkits/typeform/manifest.js';
import posthog from './toolkits/posthog/manifest.js';
import algolia from './toolkits/algolia/manifest.js';
import deepseek from './toolkits/deepseek/manifest.js';
import perplexity from './toolkits/perplexity/manifest.js';
import auth0 from './toolkits/auth0/manifest.js';
import type { ToolkitManifest } from './core/types.js';

export const toolkits: ToolkitManifest[] = [
  mathematics,
  asana,
  cloudinary,
  mongodb,
  linear,
  linkedin,
  launchdarkly,
  gmail,
  webSearch,
  github,
  notion,
  googleCalendar,
  googleSheets,
  googleDrive,
  googleDocs,
  googleMaps,
  googlePhotos,
  googleContacts,
  googleForms,
  googleMeet,
  googleSlides,
  googleClassroom,
  googleTasks,
  googleSearchConsole,
  googleAnalytics,
  googleAds,
  youtube,
  figma,
  aws,
  azure,
  gcp,
  firebase,
  grafana,
  newRelic,
  npm,
  accuweather,
  telegram,
  snowflake,
  gumroad,
  razorpay,
  paypal,
  prometheus,
  dockerHub,
  dribbble,
  reddit,
  groww,
  cloudflare,
  clickup,
  circleCi,
  slack,
  discord,
  docusign,
  confluence,
  convex,
  datadog,
  gitlab,
  bitbucket,
  huggingFace,
  hostinger,
  hackerNews,
  jira,
  jenkins,
  harness,
  hubspot,
  dynatrace,
  airtable,
  stackOverflow,
  pinterest,
  pulumi,
  terraform,
  neo4j,
  neon,
  kaggle,
  kubernetes,
  devTo,
  notebookLm,
  nasa,
  vercel,
  vault,
  zoho,
  wordpress,
  wise,
  wiz,
  servicenow,
  sentry,
  salesforce,
  sap,
  shopify,
  postman,
  powerBi,
  splunk,
  stripe,
  supabase,
  coinbase,
  digitalOcean,
  pagerduty,
  x,
  cronJob,
  crowdstrike,
  ollama,
  okta,
  openai,
  intercom,
  whatsapp,
  workday,
  make,
  jfrog,
  databricks,
  kafka,
  rabbitmq,
  redis,
  resend,
  outlook,
  teams,
  twilio,
  onenote,
  sharepoint,
  synk,
  argoCd,
  zendesk,
  elastic,
  mermaid,
  pinecone,
  opsgenie,
  zoom,
  greenhouse,
  mailchimp,
  pipedrive,
  netlify,
  clerk,
  anthropic,
  trello,
  dropbox,
  mistral,
  canva,
  miro,
  spotify,
  typeform,
  posthog,
  algolia,
  deepseek,
  perplexity,
  auth0,
];
export {
  mathematics,
  asana,
  cloudinary,
  mongodb,
  linear,
  linkedin,
  launchdarkly,
  gmail,
  webSearch,
  github,
  notion,
  googleCalendar,
  googleSheets,
  googleDrive,
  googleDocs,
  googleMaps,
  googlePhotos,
  googleContacts,
  googleForms,
  googleMeet,
  googleSlides,
  googleClassroom,
  googleTasks,
  googleSearchConsole,
  googleAnalytics,
  googleAds,
  youtube,
  figma,
  aws,
  azure,
  gcp,
  firebase,
  grafana,
  newRelic,
  npm,
  accuweather,
  telegram,
  snowflake,
  gumroad,
  razorpay,
  paypal,
  prometheus,
  dockerHub,
  dribbble,
  reddit,
  groww,
  cloudflare,
  clickup,
  circleCi,
  slack,
  discord,
  docusign,
  confluence,
  convex,
  datadog,
  gitlab,
  bitbucket,
  huggingFace,
  hostinger,
  hackerNews,
  jira,
  jenkins,
  harness,
  hubspot,
  dynatrace,
  airtable,
  stackOverflow,
  pinterest,
  pulumi,
  terraform,
  neo4j,
  neon,
  kaggle,
  kubernetes,
  devTo,
  notebookLm,
  nasa,
  vercel,
  vault,
  zoho,
  wordpress,
  wise,
  wiz,
  servicenow,
  sentry,
  salesforce,
  sap,
  shopify,
  postman,
  powerBi,
  splunk,
  stripe,
  supabase,
  coinbase,
  digitalOcean,
  pagerduty,
  x,
  cronJob,
  crowdstrike,
  ollama,
  okta,
  openai,
  intercom,
  whatsapp,
  workday,
  make,
  jfrog,
  databricks,
  kafka,
  rabbitmq,
  redis,
  resend,
  outlook,
  teams,
  twilio,
  onenote,
  sharepoint,
  synk,
  argoCd,
  zendesk,
  elastic,
  mermaid,
  pinecone,
  opsgenie,
  zoom,
  greenhouse,
  mailchimp,
  pipedrive,
  netlify,
  clerk,
  anthropic,
  trello,
  dropbox,
  mistral,
  canva,
  miro,
  spotify,
  typeform,
  posthog,
  algolia,
  deepseek,
  perplexity,
  auth0,
};
export * from './core/index.js';

export function getAllTools() {
  return toolkits.flatMap((t) =>
    t.tools.map((toolDef) => ({
      name: toolDef.name,
      description: toolDef.description ?? toolDef.tool.description ?? '',
      tool: toolDef.tool,
      requiredAuth: toolDef.requiredAuth,
      scope: toolDef.scope,
      toolkitId: t.id,
      keywords: toolDef.keywords ?? [],
      category: t.category,
      toolkitDisplayName: t.displayName,
      toolkitShortDescription: t.shortDescription,
    })),
  );
}

export function registerAllTools(registry: {
  register: (
    name: string,
    description: string,
    tool: unknown,
    options?: {
      requiredAuth?: string;
      scope?: 'read' | 'write' | 'delete';
      toolkitId?: string;
      keywords?: string[];
      category?: string;
      toolkitDisplayName?: string;
      toolkitShortDescription?: string;
    },
  ) => void;
}) {
  for (const entry of getAllTools()) {
    registry.register(entry.name, entry.description, entry.tool, {
      requiredAuth: entry.requiredAuth,
      scope: entry.scope,
      toolkitId: entry.toolkitId,
      keywords: entry.keywords,
      category: entry.category,
      toolkitDisplayName: entry.toolkitDisplayName,
      toolkitShortDescription: entry.toolkitShortDescription,
    });
  }
}
