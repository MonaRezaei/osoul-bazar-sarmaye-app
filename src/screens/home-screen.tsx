import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemeSwitcher } from '@/components/theme-switcher';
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
import { LEARNING_CATEGORIES, type CategoryId } from '@/data/categories';
import { OPTIONS_EPISODES } from '@/data/options-course';
import { QUESTIONS } from '@/data/questions';
import { getStudyPlan, STUDY_PLAN_META } from '@/data/study-plan';
import { useProgress } from '@/hooks/use-progress';
import { useTheme } from '@/hooks/use-theme';

export function HomeScreen() {
  const router = useRouter();
  const palette = useTheme();
  const { progress, planDuration, activeCompletedDays, completedOptionEpisodes } = useProgress();

  const activePlan = useMemo(() => getStudyPlan(planDuration), [planDuration]);
  const planMeta = STUDY_PLAN_META[planDuration];

  const totalAnswered = Object.keys(progress.answers).length;
  const osoulPercent =
    activePlan.length > 0 ? Math.round((activeCompletedDays.length / activePlan.length) * 100) : 0;
  const optionsPercent = Math.round(
    (completedOptionEpisodes.length / OPTIONS_EPISODES.length) * 100
  );

  const getCategoryStats = (id: CategoryId): { progressPct: number; statusLabel: string } => {
    if (id === 'osoul') {
      return {
        progressPct: osoulPercent,
        statusLabel: `${toPersianDigits(totalAnswered)} از ${toPersianDigits(QUESTIONS.length)} تست • برنامه ${planMeta.shortLabel} (${toPersianDigits(osoulPercent)}٪)`,
      };
    }
    return {
      progressPct: optionsPercent,
      statusLabel: `${toPersianDigits(completedOptionEpisodes.length)} از ${toPersianDigits(OPTIONS_EPISODES.length)} اپیزود تکمیل شده (${toPersianDigits(optionsPercent)}٪)`,
    };
  };

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          styles.container,
          { paddingBottom: BottomTabInset + Spacing.four },
        ]}>
        {/* App Header */}
        <View style={styles.header}>
          <View style={styles.headerBadge}>
            <Badge label="آکادمی آفلاین بازار سرمایه" tone="gold" />
          </View>
          <RtlText variant="hero">آموزش بازار سرمایه</RtlText>
          <RtlText variant="subhead" color="textSecondary">
            دسته‌بندی آموزشی دلخواه خود را انتخاب کنید تا وارد فضای اختصاصی آن بخش شوید
          </RtlText>
        </View>

        {/* Theme & Day/Night Switcher */}
        <ThemeSwitcher />

        {/* Section Title */}
        <View style={styles.sectionHeader}>
          <RtlText variant="section">دسته‌بندی‌های آموزشی</RtlText>
          <Badge label={`${toPersianDigits(LEARNING_CATEGORIES.length)} بخش فعال`} tone="primary" />
        </View>

        {/* Modular Category Cards */}
        {LEARNING_CATEGORIES.map((cat) => {
          const stats = getCategoryStats(cat.id);

          return (
            <Pressable
              key={cat.id}
              accessibilityRole="button"
              onPress={() => router.push(cat.route)}
              style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
              <Card
                style={{
                  gap: Spacing.md,
                  borderColor: palette.border,
                }}>
                <View style={styles.catTopRow}>
                  <View
                    style={[
                      styles.catIconWrap,
                      { backgroundColor: `${cat.accentColor}1A` },
                    ]}>
                    <AppIcon md={cat.icon} size={28} color={cat.accentColor} />
                  </View>

                  <View style={{ flex: 1, gap: 4 }}>
                    <View style={styles.badgesRow}>
                      <Badge label={cat.badge} tone={cat.id === 'options' ? 'gold' : 'primary'} />
                    </View>
                    <RtlText variant="title">{cat.title}</RtlText>
                    <RtlText variant="subhead" color="textSecondary">
                      {cat.subtitle}
                    </RtlText>
                  </View>
                </View>

                {/* Highlights Pills */}
                <View style={styles.highlightsRow}>
                  {cat.highlights.map((item, idx) => (
                    <View
                      key={idx}
                      style={[
                        styles.highlightPill,
                        { backgroundColor: palette.surfaceSubtle },
                      ]}>
                      <RtlText variant="caption" color="textSecondary">
                        {item}
                      </RtlText>
                    </View>
                  ))}
                </View>

                {/* Category Progress */}
                <View style={{ gap: 6 }}>
                  <RtlText variant="caption" color="textMuted">
                    {stats.statusLabel}
                  </RtlText>
                  <ProgressBar
                    progress={stats.progressPct}
                    color={cat.accentColor}
                    height={7}
                  />
                </View>

                {/* CTA Footer */}
                <View
                  style={[
                    styles.ctaBar,
                    { backgroundColor: palette.backgroundSelected },
                  ]}>
                  <RtlText variant="headline" customColor={palette.primary}>
                    {cat.ctaLabel}
                  </RtlText>
                  <AppIcon md="arrow-back" size={18} color={palette.primary} />
                </View>
              </Card>
            </Pressable>
          );
        })}

        {/* Extensible Future Categories Placeholder */}
        <Card variant="subtle" padding={Spacing.md} style={{ gap: 6 }}>
          <View style={styles.futureHeader}>
            <AppIcon md="add-circle-outline" size={20} color={palette.primary} />
            <RtlText variant="headline" customColor={palette.primary}>
              آماده افزودن بخش‌های آموزشی جدید
            </RtlText>
          </View>
          <RtlText variant="caption" color="textSecondary">
            هر بخش آموزشی جدیدی که در آینده اضافه کنید (مثل تحلیل تکنیکال، تحلیل بنیادی، صندوق‌ها و...) به‌صورت یک دسته‌بندی مجزا در همین صفحه نمایش داده می‌شود.
          </RtlText>
        </Card>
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
  headerBadge: {
    flexDirection: 'row-reverse',
    marginBottom: 4,
  },
  sectionHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  catTopRow: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  catIconWrap: {
    width: 54,
    height: 54,
    borderRadius: Radius.lg,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgesRow: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: 6,
  },
  highlightsRow: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: 6,
  },
  highlightPill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radius.full,
  },
  ctaBar: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two + 2,
    borderRadius: Radius.md,
  },
  futureHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
  },
});
