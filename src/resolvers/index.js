import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

const logStructured = (level, payload) => {
  const line = JSON.stringify({ level, ...payload });
  if (level === 'error') {
    console.error(line);
  } else {
    console.log(line);
  }
};

resolver.define('getSpaceDetails', async ({ payload, context }) => {
  const functionName = 'getSpaceDetails';
  const { spaceKey, spaceId } = payload ?? {};
  const startedAt = Date.now();

  // Log point 1
  logStructured('info', {
    logPoint: 'function_entry',
    functionName,
    spaceKey: spaceKey ?? null,
    spaceId: spaceId ?? null,
    accountId: context.accountId ?? null,
  });

  if (!spaceKey && !spaceId) {
    logStructured('error', {
      logPoint: 'function_error',
      functionName,
      durationMs: Date.now() - startedAt,
      message: 'Missing spaceKey/spaceId in payload',
    });
    throw new Error('spaceKey or spaceId is required');
  }

  // Confluence REST API v1 (GET /wiki/rest/api/space/...) has been deprecated/removed.
  // Use v2: /wiki/api/v2/spaces (filter by keys) or /wiki/api/v2/spaces/{id}.
  const endpointUrl = spaceId
    ? `/wiki/api/v2/spaces/${spaceId}`
    : `/wiki/api/v2/spaces?keys=${encodeURIComponent(spaceKey)}`;

  // Log point 2
  logStructured('info', {
    logPoint: 'api_request',
    functionName,
    endpointUrl,
    method: 'GET',
  });

  try {
    const response = await api.asApp().requestConfluence(
      spaceId
        ? route`/wiki/api/v2/spaces/${spaceId}`
        : route`/wiki/api/v2/spaces?keys=${spaceKey}`,
      {
        method: 'GET',
        headers: { Accept: 'application/json' },
      }
    );

    if (!response.ok) {
      const bodySnippet = (await response.text()).substring(0, 300);
      logStructured('error', {
        logPoint: 'function_error',
        functionName,
        durationMs: Date.now() - startedAt,
        status: response.status,
        endpointUrl,
        message: bodySnippet,
      });
      throw new Error(`Confluence API failed: ${response.status}`);
    }

    const json = await response.json();
    const durationMs = Date.now() - startedAt;

    const space = spaceId ? json : json?.results?.[0];
    const resultSummary = `name=${space?.name ?? 'N/A'}; type=${space?.type ?? 'N/A'}; key=${space?.key ?? spaceKey ?? 'N/A'}`;

    // Log point 3
    logStructured('info', {
      logPoint: 'function_success',
      functionName,
      durationMs,
      resultSummary,
    });

    return {
      spaceKey: space?.key ?? spaceKey ?? null,
      name: space?.name ?? 'N/A',
      type: space?.type ?? 'N/A',
    };
  } catch (err) {
    logStructured('error', {
      logPoint: 'function_error',
      functionName,
      durationMs: Date.now() - startedAt,
      message: err.message,
    });
    throw err;
  }
});

export const handler = resolver.getDefinitions();
