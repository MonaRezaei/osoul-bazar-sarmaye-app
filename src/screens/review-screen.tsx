import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { QuizQuestionCard } from '@/components/quiz-question-card';
import { AppIcon } from '@/components/ui/app-icon';
import { Card } from '@/components/ui/card';
import { PrimaryButton } from '@/components/ui/primary-button';
import { RtlText } from '@/components/ui/rtl-text';
import { MaxContentWidth, Radius, Spacing, toPersianDigits } from '@/constants/theme';
import { CHAPTER_MAP } from '@/data/chapters';
import { QUESTIONS } from '@/data/questions';
import { useProgress } from '@/hooks/use-progress';
import { useTheme } from '@/hooks/use-theme';

export function ReviewScreen() {
  const router = useRouter();
  const palette = useTheme();
  const { progress, recordAnswer, toggleBookmark } = useProgress();

  const [mode, setMode] = useState<'wrong' | 'bookmarked'>('wrong');
  const [idx, setIdx] = useState(0);
  const [selections, setSelections] = useState<Record<string, number>>({});

  const list = useMemo(() => {
    if (mode === 'wrong') {
      return QUESTIONS.filter((q) => {
        const rec = progress.answers[q.id];
        return rec && !rec.isCorrect;
      });
    }
    return QUESTIONS.filter((q) => progress.bookmarks.includes(q.id));
  }, [mode, progress.answers, progress.bookmarks]);

  const safeIdx = Math.min(idx, Math.max(0, list.length - 1));
  const current = list[safeIdx];

  const wrongTotal = QUESTIONS.filter((q) => progress.answers[q.id] && !progress.answers[q.id].isCorrect).length;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={{ flex: 1, backgroundColor: palette.background }}
      contentContainerStyle={styles.container}>
      {/* Mode Switcher */}
      <View style={styles.switchRow}>
        {(
          [
            { key: 'wrong', label: `سوالات غلط (${toPersianDigits(wrongTotal)})` },
            { key: 'bookmarked', label: `نشان‌شده‌ها (${toPersianDigits(progress.bookmarks.length)})` },
          ] as const
        ).map((tab) => {
          const active = mode === tab.key;
          return (
            <Pressable
              key={tab.key}
              onPress={() => {
                setMode(tab.key);
                setIdx(0);
                setSelections({});
              }}
              style={[
                styles.switchChip,
                {
                  backgroundColor: active ? palette.primary : palette.backgroundElement,
                  borderColor: active ? palette.primary : palette.border,
                },
              ]}>
              <RtlText
                variant="headline"
                customColor={active ? palette.primaryText : palette.textSecondary}
                align="center">
                {tab.label}
              </RtlText>
            </Pressable>
          );
        })}
      </View>

      {list.length === 0 ? (
        <Card style={{ alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.five }}>
          <AppIcon md="verified" size={46} color={palette.success} />
          <RtlText variant="section" align="center">
            {mode === 'wrong'
              ? 'فعلاً هیچ سوال غلطی برای مرور ندارید!'
              : 'هنوز هیچ سوالی را نشان‌دار نکرده‌اید.'}
          </RtlText>
          <RtlText variant="subhead" color="textSecondary" align="center">
            هنگام تمرین در هر فصل، سوالات غلط به‌صورت خودکار اینجا جمع می‌شوند تا قبل از آزمون مرورشان کنید.
          </RtlText>
          <PrimaryButton
            title="رفتن به فصل‌ها"
            icon="menu-book"
            onPress={() => router.replace('/chapters')}
          />
        </Card>
      ) : current ? (
        <>
          <RtlText variant="caption" color="textMuted">
            فصل مرتبط: {CHAPTER_MAP[current.chapterId].title}
          </RtlText>

          <QuizQuestionCard
            key={current.id}
            question={current}
            index={safeIdx}
            total={list.length}
            selectedIndex={selections[current.id]}
            isRevealed={selections[current.id] !== undefined}
            isBookmarked={progress.bookmarks.includes(current.id)}
            onSelectOption={(optIdx) => {
              setSelections((prev) => ({ ...prev, [current.id]: optIdx }));
              recordAnswer(current.id, current.chapterId, optIdx, optIdx === current.correctIndex);
            }}
            onToggleBookmark={() => toggleBookmark(current.id)}
          />

          <View style={styles.navRow}>
            <PrimaryButton
              title="سوال بعدی"
              icon="arrow-back"
              disabled={safeIdx >= list.length - 1}
              style={{ flex: 1 }}
              onPress={() => setIdx((i) => Math.min(list.length - 1, i + 1))}
            />
            <PrimaryButton
              title="قبلی"
              variant="outline"
              disabled={safeIdx === 0}
              onPress={() => setIdx((i) => Math.max(0, i - 1))}
            />
          </View>
        </>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.three,
    paddingBottom: Spacing.six,
    gap: Spacing.three,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  switchRow: {
    flexDirection: 'row-reverse',
    gap: Spacing.two,
  },
  switchChip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  navRow: {
    flexDirection: 'row-reverse',
    gap: Spacing.two,
  },
});
