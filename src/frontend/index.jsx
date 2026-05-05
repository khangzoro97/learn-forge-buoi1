import ForgeReconciler, {
  Text,
  Heading,
  Stack,
  SectionMessage,
  useProductContext,
} from '@forge/react';
import React from 'react';

const ConfluenceSpacePage = () => {
  const context = useProductContext();

  const spaceKey = context?.extension?.space?.key;
  const spaceId = context?.extension?.space?.id;

  if (!spaceKey) {
    return (
      <SectionMessage appearance="warning" title="Không tìm thấy thông tin Space">
        <Text>Trang này cần được mở trong Confluence Space để lấy context.</Text>
      </SectionMessage>
    );
  }

  return (
    <Stack space="space.200">
      <Heading as="h4">Confluence Space Page</Heading>
      <Text>Tên Space (spaceKey từ context): {spaceKey}</Text>
      <Text>Space ID: {spaceId ?? 'N/A'}</Text>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <ConfluenceSpacePage />
  </React.StrictMode>
);