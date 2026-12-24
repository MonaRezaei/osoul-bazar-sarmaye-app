import { useRouter } from 'expo-router';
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
import { CHAPTERS } from '@/data/chapters';
import { FORMULAS } from '@/data/formulas';
import { CHAPTER_LESSONS } from '@/data/lessons';
import { QUESTIONS } from '@/data/questions';
import { useProgress } from '@/hooks/use-progress';
import { useTheme } from '@/hooks/use-theme';

export function ChaptersScreen() {
  const router = useRouter();
  const palette = useTheme();
  const { progress } = useProgress();

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          styles.container,
          { paddingBottom: BottomTabInset + Spacing.four },
        ]}>
        <View style={{ gap: 4 }}>
          <RtlText variant="hero">فصل‌ها و درسنامه‌ها</RtlText>
          <RtlText variant="subhead" color="textSecondary">
            ۷ سرفصل رسمی سازمان بورس • هر فصل دارای درسنامه کوتاه و روان به همراه تمرین تشریحی
          </RtlText>
        </View>

        {/* Official Pass Rule Reminder */}
        <Card variant="subtle" padding={Spacing.md} style={{ gap: 6 }}>
          <View style={styles.ruleRow}>
            <AppIcon md="info-outline" size={18} color={palette.primary} />
            <RtlText variant="headline" customColor={palette.primary}>
              قانون رسمی قبولی آزمون اصول بازار سرمایه
            </RtlText>
          </View>
          <RtlText variant="caption" color="textSecondary">
            حداقل نمره هر فصل ۳۵٪ و میانگین وزنی کل ۵۰٪ است (۵ فصل ضریب ۴ و ۲ فصل اقتصاد و کمی ضریب ۳).
          </RtlText>
        </Card>

        {/* Separated 7 Chapters */}
        {CHAPTERS.map((chapter) => {
          const chQuestions = QUESTIONS.filter((q) => q.chapterId === chapter.id);
          const chFormulas = FORMULAS.filter((f) => f.chapterId === chapter.id);
          const lesson = CHAPTER_LESSONS[chapter.id];
          const answered = chQuestions.filter((q) => progress.answers[q.id]);
          const correct = answered.filter((q) => progress.answers[q.id]?.isCorrect);
          const completionPct = Math.round((answered.length / chQuestions.length) * 100);
          const accuracyPct =
            answered.length > 0 ? Math.round((correct.length / answered.length) * 100) : 0;

          return (
            <Card key={chapter.id} style={{ gap: Spacing.md }}>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push(`/chapter/${chapter.id}?tab=lesson`)}
                style={({ pressed }) => [styles.cardHeader, pressed && { opacity: 0.85 }]}>
                <View
                  style={[
                    styles.iconWrap,
                    { backgroundColor: `${chapter.accentColor}18` },
                  ]}>
                  <AppIcon md={chapter.materialIcon} size={26} color={chapter.accentColor} />
                </View>

                <View style={{ flex: 1, gap: 4 }}>
                  <View style={styles.badgesRow}>
                    <Badge label={`فصل ${toPersianDigits(chapter.order)}`} tone="primary" />
                    <Badge
                      label={`ضریب ${toPersianDigits(chapter.coefficient)}`}
                      tone={chapter.coefficient === 4 ? 'gold' : 'neutral'}
                    />
                    <Badge
                      label={`درسنامه ${toPersianDigits(lesson.readingMinutes)} دقیقه`}
                      tone="success"
                    />
                    {chFormulas.length > 0 ? (
                      <Badge
                        label={`${toPersianDigits(chFormulas.length)} فرمول`}
                        tone="neutral"
                      />
                    ) : null}
                  </View>
                  <RtlText variant="section">{chapter.title}</RtlText>
                  <RtlText variant="caption" color="textMuted">
                    {chapter.subtitle}
                  </RtlText>
                </View>
              </Pressable>

              {/* Progress Bar & Stats */}
              <View style={{ gap: 6 }}>
                <View style={styles.statsRow}>
                  <RtlText variant="caption" color="textSecondary">
                    تمرین‌شده: {toPersianDigits(answered.length)} از{' '}
                    {toPersianDigits(chQuestions.length)} سوال
                  </RtlText>
                  <RtlText
                    variant="caption"
                    customColor={
                      answered.length === 0
                        ? palette.textMuted
                        : accuracyPct >= 50
                          ? palette.success
                          : accuracyPct >= 35
                            ? palette.gold
                            : palette.danger
                    }>
                    {answered.length === 0
                      ? 'آماده شروع'
                      : `دقت: ${toPersianDigits(accuracyPct)}٪`}
                  </RtlText>
                </View>
                <ProgressBar progress={completionPct} color={chapter.accentColor} height={7} />
              </View>

              {/* Exam Tip */}
              <View
                style={[
                  styles.tipBox,
                  { backgroundColor: palette.surfaceSubtle },
                ]}>
                <RtlText variant="caption" color="textSecondary">
                  <RtlText variant="caption" customColor={palette.text}>
                    نکته آزمونی:{' '}
                  </RtlText>
                  {chapter.examTip}
                </RtlText>
              </View>

              {/* Dual Action Footer: Lesson & Practice */}
              <View style={styles.actionButtonsRow}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.push(`/chapter/${chapter.id}?tab=lesson`)}
                  style={({ pressed }) => [
                    styles.actionBtn,
                    {
                      backgroundColor: palette.backgroundSelected,
                      borderColor: palette.primary,
                      opacity: pressed ? 0.78 : 1,
                    },
                  ]}>
                  <AppIcon md="auto-stories" size={18} color={palette.primary} />
                  <RtlText variant="caption" customColor={palette.primary}>
                    مطالعه درسنامه
                  </RtlText>
                </Pressable>

                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.push(`/chapter/${chapter.id}?tab=practice`)}
                  style={({ pressed }) => [
                    styles.actionBtn,
                    {
                      backgroundColor: palette.primary,
                      borderColor: palette.primary,
                      opacity: pressed ? 0.78 : 1,
                    },
                  ]}>
                  <AppIcon md="quiz" size={18} color={palette.primaryText} />
                  <RtlText variant="caption" customColor={palette.primaryText}>
                    تمرین سوالات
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
  ruleRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
  },
  cardHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: Radius.md,
    borderCurve: 'continuous',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgesRow: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: 6,
  },
  statsRow: {
    flexDirection: 'row-reverse',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tipBox: {
    padding: Spacing.two + 2,
    borderRadius: Radius.sm,
    borderCurve: 'continuous',
  },
  actionButtonsRow: {
    flexDirection: 'row-reverse',
    gap: Spacing.two,
    paddingTop: 2,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
});
