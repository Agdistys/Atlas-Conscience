import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import gate from './artifact.cjs';

const expected = { id: 123, name: 'github-pages-42-2', expired: false };
const options = { expectedId: '123', expectedName: expected.name };

test('Pages waits for the uploaded artifact to become visible without replacing it', async () => {
  let reads = 0; const waits = [];
  const result = await gate.waitForPagesArtifact({ ...options,
    listArtifacts: async () => ++reads < 3 ? [] : [expected], sleep: async ms => waits.push(ms) });
  assert.deepEqual(result, expected); assert.equal(reads, 3); assert.deepEqual(waits, [5000, 5000]);
});

test('Pages ignores preserved artifacts from previous attempts', async () => {
  const previous = { ...expected, id: 122, name: 'github-pages-42-1' };
  const result = await gate.waitForPagesArtifact({ ...options,
    listArtifacts: async () => [previous, expected], sleep: async () => assert.fail('No wait required') });
  assert.deepEqual(result, expected);
});

test('Pages refuses duplicate names, another upload, expired data and malformed lists', async () => {
  for (const artifacts of [[expected, expected], [{ ...expected, id: 999 }], [{ ...expected, expired: true }], {}]) {
    await assert.rejects(gate.waitForPagesArtifact({ ...options, listArtifacts: async () => artifacts,
      sleep: async () => assert.fail('Invalid identity must fail immediately') }));
  }
});

test('Pages stops after the bounded wait and never substitutes an older artifact', async () => {
  let reads = 0; const waits = [];
  await assert.rejects(gate.waitForPagesArtifact({ ...options,
    listArtifacts: async () => { reads++; return [{ ...expected, name: 'github-pages-42-1' }]; },
    sleep: async ms => waits.push(ms) }), /invisible/);
  assert.equal(reads, 12); assert.deepEqual(waits, Array(11).fill(5000));
});

test('Pages preserves API errors and rejects missing upload identity before querying', async () => {
  const error = new Error('API unavailable');
  await assert.rejects(gate.waitForPagesArtifact({ ...options, listArtifacts: async () => { throw error; } }), e => e === error);
  for (const expectedId of ['', '123x', '0', '9007199254740992']) {
    await assert.rejects(gate.waitForPagesArtifact({ ...options, expectedId,
      listArtifacts: async () => assert.fail('No API call for an invalid ID') }), /invalide/);
  }
});

test('Pages queries the current run and shares the same artifact name across upload and deployment', async () => {
  const method = {}, calls = [], logs = [];
  await gate({ expectedId: '123', expectedName: expected.name, context: { repo: { owner: 'a', repo: 'b' }, runId: 42 },
    github: { rest: { actions: { listWorkflowRunArtifacts: method } }, paginate: async (...args) => { calls.push(args); return [expected]; } },
    core: { info: message => logs.push(message) } });
  assert.deepEqual(calls, [[method, { owner: 'a', repo: 'b', run_id: 42, per_page: 100 }]]);
  assert.equal(logs.length, 1);
  const workflow = fs.readFileSync(new URL('../../.github/workflows/pages-previews.yml', import.meta.url), 'utf8');
  assert.match(workflow, /PAGES_ARTIFACT_NAME: github-pages-\$\{\{ github.run_id \}\}-\$\{\{ github.run_attempt \}\}/);
  assert.match(workflow, /name: \$\{\{ env.PAGES_ARTIFACT_NAME \}\}/);
  assert.match(workflow, /artifact_name: \$\{\{ env.PAGES_ARTIFACT_NAME \}\}/);
  assert.match(workflow, /PAGES_ARTIFACT_ID: \$\{\{ steps.pages_artifact.outputs.artifact_id \}\}/);
  assert.ok(workflow.indexOf('Wait for the uploaded archive') < workflow.indexOf('name: Publish Pages site'));
});
