import ForgeReconciler, {
  Text,
  Heading,
  Stack,
  Spinner,
  SectionMessage,
  useProductContext,
} from '@forge/react';
import { invoke } from '@forge/bridge';
import React, { useState, useEffect } from 'react';
const IssuePanel = () => {
  const context = useProductContext();
  const [issueData, setIssueData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!context) {
      return;
    }

    const issueKey = context.extension?.issue?.key;
    if (!issueKey) {
      setError('Issue context is not available.');
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    invoke('getIssueDetails', { issueKey })
      .then((data) => {
        setIssueData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message ?? 'Failed to load issue details.');
        setIsLoading(false);
      });
  }, [context]);

  if (isLoading) {
    return (
      <Stack space="space.200" alignInline="center">
        <Spinner size="medium" label="Loading issue details..." />
        <Text>Loading issue details...</Text>
      </Stack>
    );
  }

  if (error) {
    return (
      <SectionMessage appearance="error" title="Could not load issue details">
        <Text>{error}</Text>
      </SectionMessage>
    );
  }

  return (
    <Stack space="space.200">
      <Heading as="h4">Issue Details</Heading>
      <Text>Summary: {issueData?.summary ?? 'N/A'}</Text>
      <Text>Status: {issueData?.status ?? 'N/A'}</Text>
      <Text>Assignee: {issueData?.assignee ?? 'Unassigned'}</Text>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <IssuePanel />
  </React.StrictMode>
);