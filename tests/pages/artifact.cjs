const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

async function waitForPagesArtifact({ listArtifacts, expectedId, expectedName, sleep = pause, onPending = () => {} }) {
  const id = Number(expectedId);
  if (!/^\d+$/.test(String(expectedId)) || !Number.isSafeInteger(id) || id < 1 ||
      typeof expectedName !== 'string' || !expectedName.trim()) {
    throw new Error('Identité de l’archive Pages invalide');
  }
  for (let attempt = 0; attempt < 12; attempt++) {
    const artifacts = await listArtifacts();
    if (!Array.isArray(artifacts)) throw new Error('Liste des archives Pages invalide');
    const matches = artifacts.filter(artifact => artifact.name === expectedName);
    if (matches.length > 1) throw new Error('Plusieurs archives Pages portent le nom attendu');
    if (matches.length === 1) {
      if (matches[0].id !== id || matches[0].expired !== false) {
        throw new Error('L’archive Pages visible ne correspond pas à l’envoi de cette tentative');
      }
      return matches[0];
    }
    if (attempt < 11) {
      onPending(attempt + 1);
      await sleep(5000);
    }
  }
  throw new Error('L’archive Pages envoyée reste invisible après l’attente bornée');
}

module.exports = async ({ github, context, core, expectedId, expectedName }) => {
  const artifact = await waitForPagesArtifact({
    expectedId, expectedName,
    listArtifacts: () => github.paginate(github.rest.actions.listWorkflowRunArtifacts, {
      ...context.repo, run_id: context.runId, per_page: 100
    }),
    onPending: attempt => core.info(`Archive Pages en cours de référencement (${attempt}/12).`)
  });
  core.info(`Archive Pages ${artifact.id} disponible pour cette tentative.`);
};
module.exports.waitForPagesArtifact = waitForPagesArtifact;
