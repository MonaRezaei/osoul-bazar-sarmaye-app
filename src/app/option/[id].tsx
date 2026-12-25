import { useLocalSearchParams } from 'expo-router';

import { OptionDetailScreen } from '@/screens/option-detail-screen';

export default function OptionEpisodeRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <OptionDetailScreen episodeId={id ?? 'ep01'} />;
}
