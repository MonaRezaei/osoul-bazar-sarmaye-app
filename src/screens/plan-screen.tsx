import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppIcon } from '@/components/ui/app-icon';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ProgressBar } from '@/components/ui/progress-bar';
import { RtlText } from '@/components/ui/rtl-text';
import {
  BottomTabInset,
  MaxContentWidth,
  Radius,
  Spacing,
  toPersianDigits,
} from '@/constants/theme';
import { CHAPTER_MAP } from '@/data/chapters';
import { getStudyPlan, STUDY_PLAN_META } from '@/data/study-plan';
import type { StudyDay, StudyPlanDuration } from '@/data/types';
import { useProgress } from '@/hooks/use-progress';
import { useTheme } from '@/hooks/use-theme';

const DURATION_OPTIONS: StudyPlanDuration[] = [1, 2, 3];

export function PlanScreen() {
  const router = useRouter();
  const palette = useTheme();
  const { planDuration, activeCompletedDays, setPlanDuration, toggleStudyDay } = useProgress();

  const [monthFilter, setMonthFilter] = useState<0 | 1 | 2 | 3>(0);
  const [weekFilter, setWeekFilter] = useState<number>(0);

  const plan = useMemo(() => getStudyPlan(planDuration), [planDuration]);
  const meta = STUDY_PLAN_META[planDuration];

  const completedCount = activeCompletedDays.length;
  const pct = plan.length > 0 ? Math.round((completedCount / plan.length) * 100) : 0;

  const availableWeeks = useMemo(() => {
    const filteredByMonth = monthFilter === 0 ? plan : plan.filter((d) => d.month === monthFilter);
    const set = new Set<number>();
    filteredByMonth.forEach((d) => set.add(d.week));
    return Array.from(set).sort((a, b) => a - b);
  }, [plan, monthFilter]);

  const visibleDays = useMemo(() => {
    return plan.filter((d) => {
      if (monthFilter !== 0 && d.month !== monthFilter) return false;
      if (weekFilter !== 0 && d.week !== weekFilter) return false;
      return true;
    });
  }, [plan, monthFilter, weekFilter]);

  const handleSelectDuration = (next: StudyPlanDuration) => {
    if (process.env.EXPO_OS === 'ios' || process.env.EXPO_OS === 'android') {
      Haptics.selectionAsync().catch(() => {});
    }
    setPlanDuration(next);
    setMonthFilter(0);
    setWeekFilter(0);
  };

  const handleToggleDay = (day: number) => {
    if (process.env.EXPO_OS === 'ios' || process.env.EXPO_OS === 'android') {
      Haptics.selectionAsync().catch(() => {});
    }
    toggleStudyDay(day, planDuration);
  };

  const handleAction = (item: StudyDay) => {
    if (item.isMockExam) {
      router.push('/exam');
    } else if (item.chapterId) {
      router.push(`/chapter/${item.chapterId}?tab=practice`);
    } else if (item.isReviewDay) {
      router.push('/review');
    } else {
      router.push('/formulas');
    }
  };

  const handleOpenLesson = (item: StudyDay) => {
    if (item.chapterId) {
      router.push(`/chapter/${item.chapterId}?tab=lesson`);
    }
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          styles.container,
          { paddingBottom: BottomTabInset + Spacing.four },
        ]}>
        <View style={{ gap: 4 }}>
          <RtlText variant="hero">برنامه‌ریزی آموزشی</RtlText>
          <RtlText variant="subhead" color="textSecondary">
            مدت دوره دلخواه خود را انتخاب کنید؛ برنامه روزبه‌روز متناسب با سرعت شما تنظیم می‌شود
          </RtlText>
        </View>

        {/* Duration Selector: 1, 2, or 3 Months */}
        <Card style={{ gap: Spacing.md }}>
          <View style={styles.rowBetween}>
            <View style={styles.inlineHeader}>
              <AppIcon md="calendar-month" size={20} color={palette.primary} />
              <RtlText variant="headline">مدت دوره آموزش شما چقدر باشد؟</RtlText>
            </View>
            <Badge label={meta.dailyPace} tone="gold" />
          </View>

          <View style={styles.durationRow}>
            {DURATION_OPTIONS.map((dur) => {
              const info = STUDY_PLAN_META[dur];
              const active = planDuration === dur;
              return (
                <Pressable
                  key={dur}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  onPress={() => handleSelectDuration(dur)}
                  style={({ pressed }) => [
                    styles.durationBtn,
                    {
                      backgroundColor: active ? palette.primary : palette.surfaceSubtle,
                      borderColor: active ? palette.primary : palette.border,
                      opacity: pressed ? 0.8 : 1,
                    },
                  ]}>
                  <RtlText
                    variant="headline"
                    customColor={active ? palette.primaryText : palette.text}
                    align="center">
                    {info.shortLabel}
                  </RtlText>
                  <RtlText
                    variant="caption"
                    customColor={active ? palette.primarySoft : palette.textMuted}
                    align="center">
                    {toPersianDigits(info.totalDays)} روز
                  </RtlText>
                </Pressable>
              );
            })}
          </View>

          <RtlText variant="caption" color="textSecondary">
            {meta.subtitle}
          </RtlText>
        </Card>

        {/* Progress Card */}
        <Card variant="highlighted" style={{ gap: Spacing.two + 2 }}>
          <View style={styles.rowBetween}>
            <RtlText variant="headline" customColor={palette.primary}>
              پیشرفت شما در نقشه {meta.shortLabel}
            </RtlText>
            <RtlText variant="headline" customColor={palette.primary}>
              {toPersianDigits(completedCount)} از {toPersianDigits(plan.length)} روز (
              {toPersianDigits(pct)}٪)
            </RtlText>
          </View>
          <ProgressBar progress={pct} color={palette.primary} height={9} />
        </Card>

        {/* Month Filter (only for 2-month and 3-month plans) */}
        {planDuration > 1 ? (
          <View style={styles.monthRow}>
            {(
              [
                { key: 0 as const, label: 'همه ماه‌ها' },
                { key: 1 as const, label: 'ماه ۱' },
                { key: 2 as const, label: 'ماه ۲' },
                ...(planDuration === 3 ? [{ key: 3 as const, label: 'ماه ۳' }] : []),
              ] as const
            ).map((m) => {
              const active = monthFilter === m.key;
              return (
                <Pressable
                  key={m.key}
                  onPress={() => {
                    setMonthFilter(m.key);
                    setWeekFilter(0);
                  }}
                  style={[
                    styles.weekChip,
                    {
                      backgroundColor: active ? palette.primary : palette.backgroundElement,
                      borderColor: active ? palette.primary : palette.border,
                    },
                  ]}>
                  <RtlText
                    variant="caption"
                    customColor={active ? palette.primaryText : palette.textSecondary}
                    align="center">
                    {m.label}
                  </RtlText>
                </Pressable>
              );
            })}
          </View>
        ) : null}

        {/* Week Filter Tabs (horizontal scroll so 4, 8, or 12 weeks always fit cleanly) */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.weekScrollRow}>
          <Pressable
            onPress={() => setWeekFilter(0)}
            style={[
              styles.weekPill,
              {
                backgroundColor: weekFilter === 0 ? palette.primary : palette.backgroundElement,
                borderColor: weekFilter === 0 ? palette.primary : palette.border,
              },
            ]}>
            <RtlText
              variant="caption"
              customColor={weekFilter === 0 ? palette.primaryText : palette.textSecondary}
              align="center">
              همه هفته‌ها
            </RtlText>
          </Pressable>

          {availableWeeks.map((w) => {
            const active = weekFilter === w;
            return (
              <Pressable
                key={w}
                onPress={() => setWeekFilter(w)}
                style={[
                  styles.weekPill,
                  {
                    backgroundColor: active ? palette.primary : palette.backgroundElement,
                    borderColor: active ? palette.primary : palette.border,
                  },
                ]}>
                <RtlText
                  variant="caption"
                  customColor={active ? palette.primaryText : palette.textSecondary}
                  align="center">
                  هفته {toPersianDigits(w)}
                </RtlText>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Daily Cards */}
        {visibleDays.map((item) => {
          const done = activeCompletedDays.includes(item.day);
          const chapter = item.chapterId ? CHAPTER_MAP[item.chapterId] : undefined;

          return (
            <Card
              key={`${planDuration}-${item.day}`}
              style={{
                gap: Spacing.md,
                borderColor: done ? palette.success : palette.border,
                opacity: done ? 0.92 : 1,
              }}>
              <View style={styles.dayHeader}>
                <Pressable
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: done }}
                  onPress={() => handleToggleDay(item.day)}
                  hitSlop={10}
                  style={[
                    styles.checkBox,
                    {
                      backgroundColor: done ? palette.success : 'transparent',
                      borderColor: done ? palette.success : palette.textMuted,
                    },
                  ]}>
                  {done ? <AppIcon md="check" size={18} color="#FFFFFF" /> : null}
                </Pressable>

                <View style={{ flex: 1, gap: 4 }}>
                  <View style={styles.badgesRow}>
                    <Badge
                      label={`روز ${toPersianDigits(item.day)}`}
                      tone={done ? 'success' : 'primary'}
                    />
                    {planDuration > 1 ? (
                      <Badge label={`ماه ${toPersianDigits(item.month)}`} tone="neutral" />
                    ) : null}
                    <Badge label={`هفته ${toPersianDigits(item.week)}`} tone="neutral" />
                    <Badge label={`${toPersianDigits(item.estimatedMinutes)} دقیقه`} tone="gold" />
                  </View>
                  <RtlText
                    variant="headline"
                    style={done ? { textDecorationLine: 'line-through' } : undefined}>
                    {item.title}
                  </RtlText>
                  <RtlText variant="caption" color="textMuted">
                    {item.focus}
                  </RtlText>
                </View>
              </View>

              {/* Tasks */}
              <View
                style={[
                  styles.tasksBox,
                  { backgroundColor: palette.surfaceSubtle },
                ]}>
                {item.tasks.map((task, tIdx) => (
                  <RtlText key={tIdx} variant="subhead" color="textSecondary">
                    • {task}
                  </RtlText>
                ))}
              </View>

              {/* Action Row */}
              <View style={styles.actionsWrap}>
                <View style={styles.pillsGroup}>
                  {chapter ? (
                    <Pressable
                      onPress={() => handleOpenLesson(item)}
                      style={({ pressed }) => [
                        styles.actionPill,
                        {
                          backgroundColor: palette.surfaceSubtle,
                          borderColor: palette.border,
                          borderWidth: 1,
                          opacity: pressed ? 0.75 : 1,
                        },
                      ]}>
                      <AppIcon md="auto-stories" size={15} color={palette.primary} />
                      <RtlText variant="caption" customColor={palette.primary}>
                        درسنامه
                      </RtlText>
                    </Pressable>
                  ) : null}

                  <Pressable
                    onPress={() => handleAction(item)}
                    style={({ pressed }) => [
                      styles.actionPill,
                      {
                        backgroundColor: palette.backgroundSelected,
                        opacity: pressed ? 0.75 : 1,
                      },
                    ]}>
                    <RtlText variant="caption" customColor={palette.primary}>
                      {item.isMockExam
                        ? 'ورود به آزمون شبیه‌ساز'
                        : chapter
                          ? `تمرین ${chapter.shortTitle}`
                          : 'مرور غلط‌ها و فرمول‌ها'}
                    </RtlText>
                    <AppIcon md="arrow-back" size={15} color={palette.primary} />
                  </Pressable>
                </View>

                <Pressable onPress={() => handleToggleDay(item.day)} hitSlop={8}>
                  <RtlText variant="caption" customColor={done ? palette.success : palette.textMuted}>
                    {done ? 'تکمیل شده' : 'ثبت انجام'}
                  </RtlText>
                </Pressable>
              </View>
            </Card>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.three,
    gap: Spacing.three,
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
  },
  rowBetween: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  inlineHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
  },
  durationRow: {
    flexDirection: 'row-reverse',
    gap: Spacing.two,
  },
  durationBtn: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: Radius.md,
    borderWidth: 1.2,
    gap: 2,
  },
  monthRow: {
    flexDirection: 'row-reverse',
    gap: 6,
  },
  weekChip: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  weekScrollRow: {
    flexDirection: 'row-reverse',
    gap: 8,
    paddingVertical: 2,
  },
  weekPill: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  dayHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  checkBox: {
    width: 28,
    height: 28,
    borderRadius: Radius.sm,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  badgesRow: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: 6,
  },
  tasksBox: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    gap: 6,
  },
  actionsWrap: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  pillsGroup: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  actionPill: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: Radius.full,
  },
});
