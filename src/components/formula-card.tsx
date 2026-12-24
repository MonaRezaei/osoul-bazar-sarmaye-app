import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { RtlText } from '@/components/ui/rtl-text';
import { Radius, Spacing } from '@/constants/theme';
import { CHAPTER_MAP } from '@/data/chapters';
import type { FormulaItem } from '@/data/types';
import { useTheme } from '@/hooks/use-theme';

interface FormulaCardProps {
  formula: FormulaItem;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  defaultExpanded?: boolean;
}

export function FormulaCard({
  formula,
  isBookmarked,
  onToggleBookmark,
  defaultExpanded = false,
}: FormulaCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const palette = useTheme();
  const chapter = CHAPTER_MAP[formula.chapterId];

  return (
    <Card style={{ gap: Spacing.md }}>
      {/* Header Row */}
      <View style={styles.headerRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="نشان‌دار کردن فرمول"
          onPress={onToggleBookmark}
          hitSlop={10}
          style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, padding: 4 })}>
          <AppIcon
            md={isBookmarked ? 'bookmark' : 'bookmark-border'}
            sf={isBookmarked ? 'bookmark.fill' : 'bookmark'}
            size={22}
            color={isBookmarked ? palette.gold : palette.textMuted}
          />
        </Pressable>

        <View style={{ flex: 1, gap: 4 }}>
          <View style={styles.metaRow}>
            <Badge label={chapter.shortTitle} tone="primary" />
          </View>
          <RtlText variant="section">{formula.title}</RtlText>
          <RtlText variant="caption" color="textMuted" align="right">
            {formula.englishTitle}
          </RtlText>
        </View>
      </View>

      {/* Formula Equation Box (LTR dark emerald card for crisp math readability) */}
      <View
        style={[
          styles.equationBox,
          {
            backgroundColor: palette.formulaBg,
            borderColor: palette.formulaAccent,
          },
        ]}>
        <RtlText variant="formula" customColor={palette.formulaText} selectable>
          {formula.expression}
        </RtlText>
      </View>

      {/* Purpose & When to Use */}
      <View style={{ gap: 6 }}>
        <View style={styles.inlineHeader}>
          <AppIcon md="lightbulb" sf="lightbulb.fill" size={16} color={palette.primary} />
          <RtlText variant="headline" customColor={palette.primary}>
            کاربرد فرمول چیست؟
          </RtlText>
        </View>
        <RtlText variant="body" color="textSecondary" selectable>
          {formula.purpose}
        </RtlText>
        <RtlText variant="subhead" color="textMuted">
          <RtlText variant="caption" customColor={palette.text}>
            زمان استفاده در آزمون:{' '}
          </RtlText>
          {formula.whenToUse}
        </RtlText>
      </View>

      {/* Expand/Collapse Worked Example & Variables */}
      <Pressable
        accessibilityRole="button"
        onPress={() => setExpanded((v) => !v)}
        style={({ pressed }) => [
          styles.expandBtn,
          {
            backgroundColor: palette.surfaceSubtle,
            opacity: pressed ? 0.75 : 1,
          },
        ]}>
        <AppIcon
          md={expanded ? 'expand-less' : 'expand-more'}
          sf={expanded ? 'chevron.up' : 'chevron.down'}
          size={20}
          color={palette.primary}
        />
        <RtlText variant="headline" customColor={palette.primary}>
          {expanded ? 'بستن مثال عددی و متغیرها' : 'مشاهده توضیح متغیرها و مثال عددی حل‌شده'}
        </RtlText>
      </Pressable>

      {expanded ? (
        <View style={{ gap: Spacing.md }}>
          {/* Variables */}
          <View
            style={[
              styles.subBox,
              {
                backgroundColor: palette.surfaceSubtle,
                borderColor: palette.border,
              },
            ]}>
            <RtlText variant="headline" style={{ marginBottom: 6 }}>
              توضیح نمادها و متغیرها
            </RtlText>
            <View style={{ gap: 6 }}>
              {formula.variables.map((v) => (
                <View key={v.symbol} style={styles.varRow}>
                  <View
                    style={[
                      styles.symbolChip,
                      { backgroundColor: palette.backgroundSelected },
                    ]}>
                    <RtlText variant="caption" customColor={palette.primary} align="center">
                      {v.symbol}
                    </RtlText>
                  </View>
                  <RtlText variant="subhead" color="textSecondary" style={{ flex: 1 }}>
                    {v.meaning}
                  </RtlText>
                </View>
              ))}
            </View>
          </View>

          {/* Worked Example */}
          <View
            style={[
              styles.subBox,
              {
                backgroundColor: palette.backgroundSelected,
                borderColor: palette.primary,
              },
            ]}>
            <View style={styles.inlineHeader}>
              <AppIcon md="calculate" sf="sum" size={18} color={palette.primary} />
              <RtlText variant="headline" customColor={palette.primary}>
                مثال عددی حل‌شده
              </RtlText>
            </View>
            <RtlText variant="bodyMedium" style={{ marginTop: 6 }} selectable>
              {formula.exampleProblem}
            </RtlText>
            <View style={{ gap: 6, marginTop: 10 }}>
              {formula.exampleSolution.map((step, idx) => (
                <RtlText key={idx} variant="subhead" color="textSecondary" selectable>
                  • {step}
                </RtlText>
              ))}
            </View>
            <View
              style={[
                styles.answerPill,
                { backgroundColor: palette.primary },
              ]}>
              <RtlText variant="headline" customColor={palette.primaryText} selectable>
                پاسخ نهایی: {formula.exampleAnswer}
              </RtlText>
            </View>
          </View>

          {/* Exam Trap */}
          <View
            style={[
              styles.subBox,
              {
                backgroundColor: palette.goldSoft,
                borderColor: palette.gold,
              },
            ]}>
            <View style={styles.inlineHeader}>
              <AppIcon md="warning-amber" sf="exclamationmark.triangle.fill" size={18} color={palette.gold} />
              <RtlText variant="headline" customColor={palette.gold}>
                تله تستی مهم در آزمون
              </RtlText>
            </View>
            <RtlText variant="subhead" customColor={palette.text} style={{ marginTop: 4 }}>
              {formula.examTrap}
            </RtlText>
          </View>
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two,
  },
  metaRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.two,
  },
  equationBox: {
    borderRadius: Radius.md,
    borderCurve: 'continuous',
    borderWidth: 1,
    padding: Spacing.md,
  },
  inlineHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
  },
  expandBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    borderCurve: 'continuous',
  },
  subBox: {
    borderRadius: Radius.md,
    borderCurve: 'continuous',
    borderWidth: 1,
    padding: Spacing.md,
  },
  varRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.two,
  },
  symbolChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.sm,
    minWidth: 52,
  },
  answerPill: {
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: Radius.sm,
    borderCurve: 'continuous',
  },
});
