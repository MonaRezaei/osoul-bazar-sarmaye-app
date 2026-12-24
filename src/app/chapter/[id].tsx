import { useLocalSearchParams } from 'expo-router';

import type { ChapterId } from '@/data/types';
import { ChapterPracticeScreen } from '@/screens/chapter-practice-screen';

export default function ChapterRoute() {
  const { id, tab } = useLocalSearchParams<{ id: ChapterId; tab?: 'lesson' | 'practice' }>();
  return (
    <ChapterPracticeScreen
      chapterId={id ?? 'financial-statements'}
      initialTab={tab === 'lesson' ? 'lesson' : 'practice'}
    />
  );
}
