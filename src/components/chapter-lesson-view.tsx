import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';

import { FormulaCard } from '@/components/formula-card';
import { AppIcon } from '@/components/ui/app-icon';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { PrimaryButton } from '@/components/ui/primary-button';
import { RtlText } from '@/components/ui/rtl-text';
import { Radius, Spacing, toPersianDigits } from '@/constants/theme';
import { FORMULAS } from '@/data/formulas';
import type { ChapterLesson } from '@/data/types';
import { useProgress } from '@/hooks/use-progress';
import { useTheme } from '@/hooks/use-theme';

interface ChapterLessonViewProps {
  lesson: ChapterLesson;
  onStartPractice: () => void;
}

export function ChapterLessonView({ lesson, onStartPractice }: ChapterLessonViewProps) {
  const palette = useTheme();
  const { progress, toggleFormulaBookmark } = useProgress();

  const chapterFormulas = useMemo(
    () => FORMULAS.filter((f) => f.chapterId === lesson.chapterId),
    [lesson.chapterId]
  );

  return (
    <View style={{ gap: Spacing.three }}>
      {/* Friendly Intro Card */}
      <Card variant="highlighted" style={{ gap: Spacing.two + 2 }}>
        <View style={styles.rowBetween}>
          <View style={styles.inlineHeader}>
            <AppIcon md="auto-stories" size={20} color={palette.primary} />
            <RtlText variant="headline" customColor={palette.primary}>
              این فصل به زبان ساده درباره چیست؟
            </RtlText>
          </View>
          <Badge
            label={`مطالعه ${toPersianDigits(lesson.readingMinutes)} دقیقه`}
            tone="gold"
          />
        </View>
        <RtlText variant="body" color="text" selectable>
          {lesson.intro}
        </RtlText>
      </Card>

      {/* Lesson Sections */}
      {lesson.sections.map((section, idx) => (
        <Card key={idx} style={{ gap: Spacing.md }}>
          <RtlText variant="section" customColor={palette.primary}>
            {section.title}
          </RtlText>

          <RtlText variant="body" color="text" selectable>
            {section.summary}
          </RtlText>

          {section.example ? (
            <View
              style={[
                styles.calloutBox,
                {
                  backgroundColor: palette.surfaceSubtle,
                  borderRightColor: palette.primary,
                },
              ]}>
              <View style={styles.inlineHeader}>
                <AppIcon md="lightbulb-outline" size={16} color={palette.primary} />
                <RtlText variant="caption" customColor={palette.primary}>
                  مثال ساده:
                </RtlText>
              </View>
              <RtlText variant="subhead" color="textSecondary" selectable>
                {section.example}
              </RtlText>
            </View>
          ) : null}

          <View
            style={[
              styles.calloutBox,
              {
                backgroundColor: palette.goldSoft,
                borderRightColor: palette.gold,
              },
            ]}>
            <View style={styles.inlineHeader}>
              <AppIcon md="tips-and-updates" size={16} color={palette.gold} />
              <RtlText variant="caption" customColor={palette.gold}>
                کلید پاسخ به تست:
              </RtlText>
            </View>
            <RtlText variant="subhead" customColor={palette.text} selectable>
              {section.examKey}
            </RtlText>
          </View>
        </Card>
      ))}

      {/* Quick Cheatsheet */}
      <Card variant="subtle" style={{ gap: Spacing.two + 2 }}>
        <View style={styles.inlineHeader}>
          <AppIcon md="fact-check" size={20} color={palette.success} />
          <RtlText variant="headline" customColor={palette.success}>
            مرور ۳۰ ثانیه‌ای قبل از حل سوالات
          </RtlText>
        </View>
        <View style={{ gap: 8 }}>
          {lesson.quickCheatsheet.map((tip, idx) => (
            <View key={idx} style={styles.bulletRow}>
              <View style={[styles.bulletDot, { backgroundColor: palette.primary }]} />
              <RtlText variant="subhead" color="text" style={{ flex: 1 }} selectable>
                {tip}
              </RtlText>
            </View>
          ))}
        </View>
      </Card>

      {/* Required Formulas for This Chapter */}
      <View style={{ gap: Spacing.md }}>
        <View style={styles.rowBetween}>
          <View style={styles.inlineHeader}>
            <AppIcon md="functions" size={20} color={palette.primary} />
            <RtlText variant="section">فرمول‌های لازم این فصل</RtlText>
          </View>
          {chapterFormulas.length > 0 ? (
            <Badge
              label={`${toPersianDigits(chapterFormulas.length)} فرمول ضروری`}
              tone="primary"
            />
          ) : (
            <Badge label="بدون محاسبه" tone="success" />
          )}
        </View>

        {chapterFormulas.length > 0 ? (
          chapterFormulas.map((formula) => (
            <FormulaCard
              key={formula.id}
              formula={formula}
              isBookmarked={progress.formulaBookmarks.includes(formula.id)}
              onToggleBookmark={() => toggleFormulaBookmark(formula.id)}
            />
          ))
        ) : (
          <Card variant="subtle" padding={Spacing.md} style={{ gap: 4 }}>
            <RtlText variant="bodyMedium" color="text">
              این فصل کاملاً مفهومی است و فرمول محاسباتی ندارد!
            </RtlText>
            <RtlText variant="caption" color="textSecondary">
              با تسلط بر همین درسنامه و مرور ۳۰ ثانیه‌ای بالا می‌توانید به تمام سوالات این فصل پاسخ دهید.
            </RtlText>
          </Card>
        )}
      </View>

      {/* CTA to jump straight to questions */}
      <PrimaryButton
        title="آماده‌ام! شروع تمرین سوالات این فصل"
        icon="quiz"
        onPress={onStartPractice}
      />
    </View>
  );
}

const styles = StyleSheet.create({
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
  calloutBox: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderRightWidth: 3,
    gap: 4,
  },
  bulletRow: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    gap: 8,
  },
  bulletDot: {
    width: 7,
    height: 7,
    borderRadius: Radius.full,
    marginTop: 8,
  },
});
