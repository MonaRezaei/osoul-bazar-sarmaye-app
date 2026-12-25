import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppIcon } from '@/components/ui/app-icon';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { PrimaryButton } from '@/components/ui/primary-button';
import { ProgressBar } from '@/components/ui/progress-bar';
import { RtlText } from '@/components/ui/rtl-text';
import {
  BottomTabInset,
  MaxContentWidth,
  Radius,
  Spacing,
  toPersianDigits,
} from '@/constants/theme';
import { CHAPTERS } from '@/data/chapters';
import { FORMULAS } from '@/data/formulas';
import { QUESTIONS } from '@/data/questions';
import { getStudyPlan, STUDY_PLAN_META } from '@/data/study-plan';
import { useProgress } from '@/hooks/use-progress';
import { useTheme } from '@/hooks/use-theme';

export function OsoulHubScreen() {
  const router = useRouter();
  const palette = useTheme();
  const { progress, planDuration, activeCompletedDays } = useProgress();

  const activePlan = useMemo(() => getStudyPlan(planDuration), [planDuration]);
  const planMeta = STUDY_PLAN_META[planDuration];

  const answeredList = Object.values(progress.answers);
  const totalAnswered = answeredList.length;
  const totalCorrect = answeredList.filter((a) => a.isCorrect).length;
  const wrongCount = answeredList.filter((a) => !a.isCorrect).length;
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const completedDaysCount = activeCompletedDays.length;
  const planPercent =
    activePlan.length > 0 ? Math.round((completedDaysCount / activePlan.length) * 100) : 0;

  const nextDay =
    activePlan.find((d) => !activeCompletedDays.includes(d.day)) ??
    activePlan[activePlan.length - 1];

  const handleStartToday = () => {
    if (nextDay.isMockExam) {
      router.push('/exam');
    } else if (nextDay.chapterId) {
      router.push(`/chapter/${nextDay.chapterId}?tab=practice`);
    } else if (nextDay.isReviewDay) {
      router.push('/review');
    } else {
      router.push('/plan');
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
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTopRow}>
            <Badge label={`مسیر ${planMeta.shortLabel} قبولی`} tone="gold" />
            <Pressable
              onPress={() => router.push('/plan')}
              hitSlop={8}
              style={({ pressed }) => [
                styles.changePlanPill,
                {
                  backgroundColor: palette.backgroundSelected,
                  opacity: pressed ? 0.75 : 1,
                },
              ]}>
              <AppIcon md="tune" size={14} color={palette.primary} />
              <RtlText variant="caption" customColor={palette.primary}>
                تغییر مدت (۱، ۲ یا ۳ ماه)
              </RtlText>
            </Pressable>
          </View>
          <RtlText variant="hero">آزمون اصول بازار سرمایه</RtlText>
          <RtlText variant="subhead" color="textSecondary">
            آمادگی کامل در {toPersianDigits(planMeta.totalDays)} روز ({planMeta.dailyPace}) برای آزمون رسمی سازمان بورس
          </RtlText>
        </View>

        {/* Mastery Summary Hero Card */}
        <View style={[styles.heroCard, { backgroundColor: palette.primary }]}>
          <View style={styles.heroTopRow}>
            <View style={{ flex: 1, gap: 4 }}>
              <RtlText variant="caption" customColor={palette.primarySoft}>
                پیشرفت {planMeta.label}
              </RtlText>
              <RtlText variant="title" customColor={palette.primaryText}>
                {toPersianDigits(completedDaysCount)} از {toPersianDigits(planMeta.totalDays)} روز تکمیل شده
              </RtlText>
            </View>
            <View
              style={[
                styles.percentCircle,
                { backgroundColor: 'rgba(255,255,255,0.18)' },
              ]}>
              <RtlText
                variant="section"
                customColor={palette.primaryText}
                align="center"
                style={{ fontVariant: ['tabular-nums'] }}>
                {toPersianDigits(planPercent)}٪
              </RtlText>
            </View>
          </View>

          <View
            style={{
              height: 8,
              borderRadius: Radius.full,
              backgroundColor: 'rgba(255,255,255,0.22)',
              overflow: 'hidden',
              flexDirection: 'row-reverse',
            }}>
            <View
              style={{
                width: `${planPercent}%`,
                height: '100%',
                backgroundColor: '#FBBF24',
                borderRadius: Radius.full,
              }}
            />
          </View>

          <View style={styles.heroStatsRow}>
            <View style={styles.heroStatItem}>
              <RtlText variant="headline" customColor={palette.primaryText} align="center">
                {toPersianDigits(totalAnswered)} / {toPersianDigits(QUESTIONS.length)}
              </RtlText>
              <RtlText variant="caption" customColor={palette.primarySoft} align="center">
                تست پاسخ‌داده‌شده
              </RtlText>
            </View>
            <View style={[styles.heroDivider, { backgroundColor: 'rgba(255,255,255,0.22)' }]} />
            <View style={styles.heroStatItem}>
              <RtlText variant="headline" customColor={palette.primaryText} align="center">
                {toPersianDigits(accuracy)}٪
              </RtlText>
              <RtlText variant="caption" customColor={palette.primarySoft} align="center">
                دقت پاسخگویی
              </RtlText>
            </View>
            <View style={[styles.heroDivider, { backgroundColor: 'rgba(255,255,255,0.22)' }]} />
            <View style={styles.heroStatItem}>
              <RtlText variant="headline" customColor={palette.primaryText} align="center">
                {toPersianDigits(FORMULAS.length)}
              </RtlText>
              <RtlText variant="caption" customColor={palette.primarySoft} align="center">
                فرمول با مثال
              </RtlText>
            </View>
          </View>
        </View>

        {/* Osoul Main Tools Grid (4 dedicated sections) */}
        <View style={{ gap: Spacing.md }}>
          <View style={styles.quickGrid}>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/chapters')}
              style={({ pressed }) => [
                styles.quickCard,
                {
                  backgroundColor: palette.backgroundElement,
                  borderColor: palette.border,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}>
              <View style={[styles.quickIcon, { backgroundColor: palette.primarySoft }]}>
                <AppIcon md="menu-book" size={22} color={palette.primary} />
              </View>
              <RtlText variant="headline">فصل‌ها و درسنامه</RtlText>
              <RtlText variant="caption" color="textMuted">
                ۷ فصل رسمی + {toPersianDigits(QUESTIONS.length)} سوال
              </RtlText>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/exam')}
              style={({ pressed }) => [
                styles.quickCard,
                {
                  backgroundColor: palette.backgroundElement,
                  borderColor: palette.border,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}>
              <View style={[styles.quickIcon, { backgroundColor: palette.goldSoft }]}>
                <AppIcon md="quiz" size={22} color={palette.gold} />
              </View>
              <RtlText variant="headline">شبیه‌ساز آزمون</RtlText>
              <RtlText variant="caption" color="textMuted">
                با ضرایب رسمی و نمره منفی
              </RtlText>
            </Pressable>
          </View>

          <View style={styles.quickGrid}>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/formulas')}
              style={({ pressed }) => [
                styles.quickCard,
                {
                  backgroundColor: palette.backgroundElement,
                  borderColor: palette.border,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}>
              <View style={[styles.quickIcon, { backgroundColor: palette.successSoft }]}>
                <AppIcon md="functions" size={22} color={palette.success} />
              </View>
              <RtlText variant="headline">بانک فرمول‌ها</RtlText>
              <RtlText variant="caption" color="textMuted">
                {toPersianDigits(FORMULAS.length)} فرمول + مثال عددی
              </RtlText>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => router.push('/plan')}
              style={({ pressed }) => [
                styles.quickCard,
                {
                  backgroundColor: palette.backgroundElement,
                  borderColor: palette.border,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}>
              <View style={[styles.quickIcon, { backgroundColor: palette.primarySoft }]}>
                <AppIcon md="calendar-month" size={22} color={palette.primary} />
              </View>
              <RtlText variant="headline">برنامه‌ریزی دوره</RtlText>
              <RtlText variant="caption" color="textMuted">
                ۱، ۲ یا ۳ ماهه ({planMeta.shortLabel})
              </RtlText>
            </Pressable>
          </View>

          {/* Review Wrong / Bookmarked Strip */}
          <Pressable
            accessibilityRole="button"
            onPress={() => router.push('/review')}
            style={({ pressed }) => ({ opacity: pressed ? 0.82 : 1 })}>
            <Card padding={Spacing.md} style={styles.reviewStrip}>
              <View style={styles.reviewLeft}>
                <View style={[styles.reviewIcon, { backgroundColor: palette.dangerSoft }]}>
                  <AppIcon md="replay" size={20} color={palette.danger} />
                </View>
                <View style={{ gap: 2 }}>
                  <RtlText variant="headline">مرور غلط‌ها و نشان‌شده‌ها</RtlText>
                  <RtlText variant="caption" color="textMuted">
                    {toPersianDigits(wrongCount)} غلط • {toPersianDigits(progress.bookmarks.length)} نشان‌دار
                  </RtlText>
                </View>
              </View>
              <AppIcon md="arrow-back" size={18} color={palette.textMuted} />
            </Card>
          </Pressable>
        </View>

        {/* Today's Mission */}
        <Card variant="highlighted" style={{ gap: Spacing.md }}>
          <View style={styles.rowBetween}>
            <Badge
              label={`روز ${toPersianDigits(nextDay.day)} • هفته ${toPersianDigits(nextDay.week)}`}
              tone="primary"
            />
            <View style={styles.inlineIcon}>
              <RtlText variant="caption" color="textMuted">
                {toPersianDigits(nextDay.estimatedMinutes)} دقیقه
              </RtlText>
              <AppIcon md="schedule" size={16} color={palette.textMuted} />
            </View>
          </View>

          <View style={{ gap: 4 }}>
            <RtlText variant="section">{nextDay.title}</RtlText>
            <RtlText variant="subhead" color="textSecondary">
              {nextDay.focus}
            </RtlText>
          </View>

          <View style={styles.missionActions}>
            <PrimaryButton
              title="شروع ماموریت امروز"
              icon="play-arrow"
              style={{ flex: 1 }}
              onPress={handleStartToday}
            />
            {nextDay.chapterId ? (
              <PrimaryButton
                title="درسنامه فصل"
                variant="outline"
                icon="auto-stories"
                onPress={() => router.push(`/chapter/${nextDay.chapterId}?tab=lesson`)}
              />
            ) : null}
          </View>
        </Card>

        {/* 7 Chapters Mastery Snapshot */}
        <View style={{ gap: Spacing.md }}>
          <View style={styles.rowBetween}>
            <RtlText variant="section">وضعیت تسلط روی ۷ فصل آزمون</RtlText>
            <Pressable onPress={() => router.push('/chapters')} hitSlop={8}>
              <RtlText variant="caption" customColor={palette.primary}>
                مشاهده همه
              </RtlText>
            </Pressable>
          </View>

          <Card padding={Spacing.md} style={{ gap: Spacing.md }}>
            {CHAPTERS.map((ch, idx) => {
              const chQs = QUESTIONS.filter((q) => q.chapterId === ch.id);
              const chAns = chQs.filter((q) => progress.answers[q.id]);
              const chCorr = chAns.filter((q) => progress.answers[q.id]?.isCorrect);
              const chAcc = chAns.length > 0 ? Math.round((chCorr.length / chAns.length) * 100) : 0;
              const completion = Math.round((chAns.length / chQs.length) * 100);

              return (
                <Pressable
                  key={ch.id}
                  onPress={() => router.push(`/chapter/${ch.id}?tab=lesson`)}
                  style={({ pressed }) => [
                    styles.chapterRow,
                    idx < CHAPTERS.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: palette.border,
                      paddingBottom: Spacing.md,
                    },
                    pressed && { opacity: 0.7 },
                  ]}>
                  <View style={styles.chapterTopRow}>
                    <View style={styles.chapterTitleWrap}>
                      <View
                        style={[
                          styles.miniDot,
                          { backgroundColor: ch.accentColor },
                        ]}
                      />
                      <RtlText variant="bodyMedium" numberOfLines={1} style={{ flex: 1 }}>
                        {toPersianDigits(ch.order)}. {ch.shortTitle}
                      </RtlText>
                    </View>
                    <View style={styles.chapterMetaWrap}>
                      <Badge label={`ضریب ${toPersianDigits(ch.coefficient)}`} tone="neutral" />
                      <RtlText
                        variant="caption"
                        customColor={
                          chAns.length === 0
                            ? palette.textMuted
                            : chAcc >= 50
                              ? palette.success
                              : chAcc >= 35
                                ? palette.gold
                                : palette.danger
                        }>
                        {chAns.length === 0 ? 'شروع نشده' : `دقت ${toPersianDigits(chAcc)}٪`}
                      </RtlText>
                    </View>
                  </View>
                  <ProgressBar progress={completion} color={ch.accentColor} height={6} />
                </Pressable>
              );
            })}
          </Card>
        </View>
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
  header: {
    gap: 4,
    paddingTop: Spacing.one,
  },
  headerTopRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: Spacing.two,
    marginBottom: 4,
  },
  changePlanPill: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  heroCard: {
    borderRadius: Radius.xl,
    borderCurve: 'continuous',
    padding: Spacing.lg,
    gap: Spacing.three,
  },
  heroTopRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.md,
  },
  percentCircle: {
    width: 62,
    height: 62,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroStatsRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.one,
  },
  heroStatItem: {
    flex: 1,
    gap: 2,
  },
  heroDivider: {
    width: 1,
    height: 30,
  },
  rowBetween: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  inlineIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  missionActions: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  quickGrid: {
    flexDirection: 'row-reverse',
    gap: Spacing.md,
  },
  quickCard: {
    flex: 1,
    borderRadius: Radius.lg,
    borderCurve: 'continuous',
    borderWidth: 1,
    padding: Spacing.three,
    gap: 6,
    alignItems: 'flex-end',
  },
  quickIcon: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  reviewStrip: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  reviewLeft: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.md,
  },
  reviewIcon: {
    width: 38,
    height: 38,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chapterRow: {
    gap: 8,
  },
  chapterTopRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  chapterTitleWrap: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  chapterMetaWrap: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 8,
  },
  miniDot: {
    width: 10,
    height: 10,
    borderRadius: Radius.full,
  },
});
