import { Stack, useRouter } from 'expo-router';
import { type ComponentRef, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ChapterLessonView } from '@/components/chapter-lesson-view';
import { QuizQuestionCard } from '@/components/quiz-question-card';
import { AppIcon } from '@/components/ui/app-icon';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { PrimaryButton } from '@/components/ui/primary-button';
import { ProgressBar } from '@/components/ui/progress-bar';
import { RtlText } from '@/components/ui/rtl-text';
import { MaxContentWidth, Radius, Spacing, toPersianDigits } from '@/constants/theme';
import { CHAPTER_MAP } from '@/data/chapters';
import { getLessonByChapter } from '@/data/lessons';
import { getQuestionsByChapter } from '@/data/questions';
import type { ChapterId } from '@/data/types';
import { useProgress } from '@/hooks/use-progress';
import { useTheme } from '@/hooks/use-theme';

type FilterMode = 'all' | 'unanswered' | 'wrong' | 'exam';
type ChapterTab = 'lesson' | 'practice';

export function ChapterPracticeScreen({
  chapterId,
  initialTab = 'practice',
}: {
  chapterId: ChapterId;
  initialTab?: ChapterTab;
}) {
  const router = useRouter();
  const palette = useTheme();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const { progress, recordAnswer, toggleBookmark } = useProgress();

  const chapter = CHAPTER_MAP[chapterId];
  const lesson = useMemo(() => getLessonByChapter(chapterId), [chapterId]);
  const allQuestions = useMemo(() => getQuestionsByChapter(chapterId), [chapterId]);

  const [activeTab, setActiveTab] = useState<ChapterTab>(initialTab);
  const [filter, setFilter] = useState<FilterMode>('all');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [sessionSelections, setSessionSelections] = useState<Record<string, number>>({});
  const [showSummary, setShowSummary] = useState(false);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab, chapterId]);

  const filteredQuestions = useMemo(() => {
    let base = allQuestions;
    if (filter === 'unanswered') {
      base = allQuestions.filter((q) => !progress.answers[q.id]);
    } else if (filter === 'wrong') {
      base = allQuestions.filter((q) => {
        const rec = progress.answers[q.id];
        return rec && !rec.isCorrect;
      });
    } else if (filter === 'exam') {
      base = allQuestions.filter((q) => q.difficulty === 'آزمونی');
    }

    if (shuffleSeed === 0) return base;
    const copy = [...base];
    let seed = shuffleSeed;
    for (let i = copy.length - 1; i > 0; i--) {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      const j = seed % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [allQuestions, filter, progress.answers, shuffleSeed]);

  const safeIdx = Math.min(currentIdx, Math.max(0, filteredQuestions.length - 1));
  const currentQuestion = filteredQuestions[safeIdx];

  const handleChangeFilter = (next: FilterMode) => {
    setFilter(next);
    setCurrentIdx(0);
    setShowSummary(false);
    setSessionSelections({});
  };

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion) return;
    setSessionSelections((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
    recordAnswer(
      currentQuestion.id,
      chapterId,
      optionIndex,
      optionIndex === currentQuestion.correctIndex
    );
  };

  const handleSwitchTab = (tab: ChapterTab) => {
    setActiveTab(tab);
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  const sessionCorrect = Object.entries(sessionSelections).filter(([qId, sel]) => {
    const q = allQuestions.find((item) => item.id === qId);
    return q && q.correctIndex === sel;
  }).length;

  const sessionTotal = Object.keys(sessionSelections).length;

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <Stack.Screen options={{ title: chapter ? chapter.shortTitle : 'فصل' }} />

      <ScrollView
        ref={scrollRef}
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.container}>
        {/* Chapter Header Banner */}
        {chapter ? (
          <Card variant="subtle" padding={Spacing.md} style={{ gap: Spacing.two }}>
            <View style={styles.headerTop}>
              <Badge
                label={`فصل ${toPersianDigits(chapter.order)} • ضریب ${toPersianDigits(chapter.coefficient)}`}
                tone="primary"
              />
              <RtlText variant="caption" color="textMuted">
                درسنامه {toPersianDigits(lesson.readingMinutes)} دقیقه • {toPersianDigits(allQuestions.length)} سوال
              </RtlText>
            </View>
            <RtlText variant="headline">{chapter.title}</RtlText>
          </Card>
        ) : null}

        {/* Lesson vs Practice Segmented Switcher */}
        <View
          style={[
            styles.modeSwitchWrap,
            {
              backgroundColor: palette.backgroundElement,
              borderColor: palette.border,
            },
          ]}>
          {(
            [
              { key: 'lesson' as ChapterTab, label: 'درسنامه روان', icon: 'auto-stories' as const },
              { key: 'practice' as ChapterTab, label: 'تمرین سوالات', icon: 'quiz' as const },
            ] as const
          ).map((item) => {
            const active = activeTab === item.key;
            return (
              <Pressable
                key={item.key}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                onPress={() => handleSwitchTab(item.key)}
                style={[
                  styles.modeSwitchBtn,
                  {
                    backgroundColor: active ? palette.primary : 'transparent',
                  },
                ]}>
                <AppIcon
                  md={item.icon}
                  size={18}
                  color={active ? palette.primaryText : palette.textSecondary}
                />
                <RtlText
                  variant="headline"
                  customColor={active ? palette.primaryText : palette.textSecondary}
                  align="center">
                  {item.label}
                </RtlText>
              </Pressable>
            );
          })}
        </View>

        {activeTab === 'lesson' ? (
          <ChapterLessonView
            lesson={lesson}
            onStartPractice={() => handleSwitchTab('practice')}
          />
        ) : (
          <>
            {/* Filter Chips + Shuffle */}
            <View style={{ gap: Spacing.two }}>
              <View style={styles.filterRow}>
                {(
                  [
                    { key: 'all', label: `همه (${toPersianDigits(allQuestions.length)})` },
                    {
                      key: 'exam',
                      label: `آزمونی (${toPersianDigits(
                        allQuestions.filter((q) => q.difficulty === 'آزمونی').length
                      )})`,
                    },
                    {
                      key: 'unanswered',
                      label: `جدید (${toPersianDigits(
                        allQuestions.filter((q) => !progress.answers[q.id]).length
                      )})`,
                    },
                    {
                      key: 'wrong',
                      label: `غلط (${toPersianDigits(
                        allQuestions.filter(
                          (q) => progress.answers[q.id] && !progress.answers[q.id].isCorrect
                        ).length
                      )})`,
                    },
                  ] as const
                ).map((item) => {
                  const active = filter === item.key;
                  return (
                    <Pressable
                      key={item.key}
                      onPress={() => handleChangeFilter(item.key)}
                      style={[
                        styles.filterChip,
                        {
                          backgroundColor: active ? palette.primary : palette.backgroundElement,
                          borderColor: active ? palette.primary : palette.border,
                        },
                      ]}>
                      <RtlText
                        variant="caption"
                        customColor={active ? palette.primaryText : palette.textSecondary}
                        align="center"
                        numberOfLines={1}>
                        {item.label}
                      </RtlText>
                    </Pressable>
                  );
                })}
              </View>

              <View style={styles.shuffleRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    setShuffleSeed((s) => (s === 0 ? Date.now() : s + 1));
                    setCurrentIdx(0);
                    setShowSummary(false);
                  }}
                  style={({ pressed }) => [
                    styles.shuffleBtn,
                    {
                      backgroundColor:
                        shuffleSeed > 0 ? palette.backgroundSelected : palette.backgroundElement,
                      borderColor: shuffleSeed > 0 ? palette.primary : palette.border,
                      opacity: pressed ? 0.75 : 1,
                    },
                  ]}>
                  <AppIcon md="shuffle" size={16} color={palette.primary} />
                  <RtlText variant="caption" customColor={palette.primary}>
                    {shuffleSeed > 0 ? 'چینش تصادفی جدید' : 'تصادفی‌سازی ترتیب سوالات'}
                  </RtlText>
                </Pressable>

                {shuffleSeed > 0 ? (
                  <Pressable
                    onPress={() => {
                      setShuffleSeed(0);
                      setCurrentIdx(0);
                    }}
                    hitSlop={8}>
                    <RtlText variant="caption" color="textMuted">
                      بازگشت به ترتیب عادی
                    </RtlText>
                  </Pressable>
                ) : null}
              </View>
            </View>

            {/* Empty State */}
            {filteredQuestions.length === 0 ? (
              <Card style={{ alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.five }}>
                <AppIcon md="check-circle-outline" size={44} color={palette.success} />
                <RtlText variant="section" align="center">
                  {filter === 'wrong'
                    ? 'آفرین! هیچ سوال غلطی در این فصل ندارید.'
                    : 'به تمام سوالات این فصل پاسخ داده‌اید!'}
                </RtlText>
                <PrimaryButton
                  title="مرور دوباره همه سوالات فصل"
                  variant="secondary"
                  onPress={() => handleChangeFilter('all')}
                />
              </Card>
            ) : showSummary ? (
              /* End of Chapter Summary */
              <Card style={{ gap: Spacing.three, paddingVertical: Spacing.four }}>
                <View style={{ alignItems: 'center', gap: 6 }}>
                  <AppIcon md="emoji-events" size={48} color={palette.gold} />
                  <RtlText variant="title" align="center">
                    پایان تمرین این فصل!
                  </RtlText>
                  <RtlText variant="subhead" color="textSecondary" align="center">
                    در این نوبت به {toPersianDigits(sessionTotal)} سوال پاسخ دادید و{' '}
                    {toPersianDigits(sessionCorrect)} پاسخ صحیح ثبت شد.
                  </RtlText>
                </View>

                <View style={styles.summaryStats}>
                  <View style={[styles.summaryBox, { backgroundColor: palette.successSoft }]}>
                    <RtlText variant="title" customColor={palette.success} align="center">
                      {toPersianDigits(sessionCorrect)}
                    </RtlText>
                    <RtlText variant="caption" customColor={palette.success} align="center">
                      پاسخ درست
                    </RtlText>
                  </View>
                  <View style={[styles.summaryBox, { backgroundColor: palette.dangerSoft }]}>
                    <RtlText variant="title" customColor={palette.danger} align="center">
                      {toPersianDigits(Math.max(0, sessionTotal - sessionCorrect))}
                    </RtlText>
                    <RtlText variant="caption" customColor={palette.danger} align="center">
                      پاسخ غلط
                    </RtlText>
                  </View>
                </View>

                <View style={{ gap: Spacing.two }}>
                  <PrimaryButton
                    title="مرور سریع درسنامه این فصل"
                    variant="secondary"
                    icon="auto-stories"
                    onPress={() => handleSwitchTab('lesson')}
                  />
                  <PrimaryButton
                    title="شروع مجدد سوالات این فصل"
                    icon="replay"
                    onPress={() => {
                      setSessionSelections({});
                      setCurrentIdx(0);
                      setShowSummary(false);
                    }}
                  />
                  <PrimaryButton
                    title="بازگشت به فهرست فصل‌ها"
                    variant="outline"
                    onPress={() => router.back()}
                  />
                </View>
              </Card>
            ) : currentQuestion ? (
              <>
                {/* Progress Strip */}
                <ProgressBar
                  progress={((safeIdx + 1) / filteredQuestions.length) * 100}
                  color={chapter?.accentColor ?? palette.primary}
                  height={6}
                />

                {/* Question + Immediate Solution */}
                <QuizQuestionCard
                  key={currentQuestion.id}
                  question={currentQuestion}
                  index={safeIdx}
                  total={filteredQuestions.length}
                  selectedIndex={sessionSelections[currentQuestion.id]}
                  isRevealed={sessionSelections[currentQuestion.id] !== undefined}
                  isBookmarked={progress.bookmarks.includes(currentQuestion.id)}
                  onSelectOption={handleSelectOption}
                  onToggleBookmark={() => toggleBookmark(currentQuestion.id)}
                />

                {/* Bottom Navigation */}
                <View style={styles.navRow}>
                  <PrimaryButton
                    title={
                      safeIdx === filteredQuestions.length - 1 ? 'مشاهده نتیجه فصل' : 'سوال بعدی'
                    }
                    icon={safeIdx === filteredQuestions.length - 1 ? 'done-all' : 'arrow-back'}
                    style={{ flex: 1 }}
                    onPress={() => {
                      if (safeIdx === filteredQuestions.length - 1) {
                        setShowSummary(true);
                      } else {
                        setCurrentIdx((i) => i + 1);
                      }
                    }}
                  />
                  <PrimaryButton
                    title="قبلی"
                    variant="outline"
                    disabled={safeIdx === 0}
                    onPress={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  />
                </View>
              </>
            ) : null}
          </>
        )}
      </ScrollView>
    </View>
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
  headerTop: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  modeSwitchWrap: {
    flexDirection: 'row-reverse',
    padding: 4,
    borderRadius: Radius.lg,
    borderWidth: 1,
    gap: 6,
  },
  modeSwitchBtn: {
    flex: 1,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: Radius.md,
  },
  filterRow: {
    flexDirection: 'row-reverse',
    gap: Spacing.two,
  },
  filterChip: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 6,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  shuffleRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  shuffleBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  navRow: {
    flexDirection: 'row-reverse',
    gap: Spacing.two,
    paddingTop: Spacing.one,
  },
  summaryStats: {
    flexDirection: 'row-reverse',
    gap: Spacing.md,
  },
  summaryBox: {
    flex: 1,
    padding: Spacing.three,
    borderRadius: Radius.md,
    gap: 4,
  },
});
