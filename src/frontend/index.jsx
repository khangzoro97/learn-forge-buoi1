import ForgeReconciler, {
  Text,
  Heading,
  Stack,
  Spinner,
  SectionMessage,
  useProductContext,
} from '@forge/react';
import { invoke } from '@forge/bridge';
import React, { useEffect, useState } from 'react';

const ConfluenceSpacePage = () => {
  const context = useProductContext();
  const spaceKey = context?.extension?.space?.key;
  const spaceId = context?.extension?.space?.id;

  const [spaceData, setSpaceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!spaceKey) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    invoke('getSpaceDetails', { spaceKey, spaceId })
      .then((data) => {
        setSpaceData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message ?? 'Không tải được thông tin space.');
        setLoading(false);
      });
  }, [spaceKey, spaceId]);

  if (!spaceKey) {
    return (
      <SectionMessage appearance="warning" title="Không tìm thấy thông tin Space">
        <Text>Trang này cần được mở trong Confluence Space để lấy context.</Text>
      </SectionMessage>
    );
  }

  if (loading) {
    return (
      <Stack space="space.200" alignInline="center">
        <Spinner size="medium" label="Đang tải thông tin space..." />
        <Text>Đang tải...</Text>
      </Stack>
    );
  }

  if (error) {
    return (
      <SectionMessage appearance="error" title="Lỗi tải dữ liệu">
        <Text>{error}</Text>
      </SectionMessage>
    );
  }

  return (
    <Stack space="space.200">
      <Heading as="h4">Confluence Space Page</Heading>
      <Text>Tên Space (từ API, không hardcode): {spaceData?.name}</Text>
      <Text>Space key (context): {spaceKey}</Text>
      <Text>Space ID (context): {spaceId ?? 'N/A'}</Text>
      <Text>Loại space: {spaceData?.type ?? 'N/A'}</Text>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <ConfluenceSpacePage />
  </React.StrictMode>
);
