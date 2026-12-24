import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { RtlText } from '@/components/ui/rtl-text';
import { Radius, Spacing, toPersianDigits } from '@/constants/theme';
import { FORMULAS } from '@/data/formulas';
import type { Question } from '@/data/types';
import { useTheme } from '@/hooks/use-theme';

interface QuizQuestionCardProps {
  question: Question;
  index: number;
  total: number;
  selectedIndex: number | undefined;
  isRevealed: boolean;
  isBookmarked: boolean;
  onSelectOption: (optionIndex: number) => void;
  onToggleBookmark: () => void;
}

const OPTION_LABELS = ['۱', '۲', '۳', '۴'];

export function QuizQuestionCard({
  question,
  index,
  total,
  selectedIndex,
  isRevealed,
  isBookmarked,
  onSelectOption,
  onToggleBookmark,
}: QuizQuestionCardProps) {
  const [showFormula, setShowFormula] = useState(false);
  const palette = useTheme();

  const relatedFormula = question.formulaId
    ? FORMULAS.find((f) => f.id === question.formulaId)
    : undefined;

  const handlePressOption = (optIdx: number) => {
    if (isRevealed) return;
    if (process.env.EXPO_OS === 'ios' || process.env.EXPO_OS === 'android') {
      Haptics.selectionAsync().catch(() => {});
    }
    onSelectOption(optIdx);
  };

  return (
    <View style={{ gap: Spacing.three }}>
      {/* Question Card */}
      <Card style={{ gap: Spacing.md }}>
        <View style={styles.topRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="نشان‌دار کردن سوال"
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

          <View style={styles.badgesRow}>
            <Badge
              label={`سوال ${toPersianDigits(index + 1)} از ${toPersianDigits(total)}`}
              tone="primary"
            />
            <Badge
              label={question.difficulty}
              tone={question.difficulty === 'آزمونی' ? 'gold' : 'neutral'}
            />
            {question.topic ? <Badge label={question.topic} tone="neutral" /> : null}
          </View>
        </View>

        <RtlText variant="section" selectable>
          {question.prompt}
        </RtlText>
      </Card>

      {/* Options */}
      <View style={{ gap: Spacing.two + 2 }}>
        {question.options.map((option, optIdx) => {
          const isSelected = selectedIndex === optIdx;
          const isCorrectOption = optIdx === question.correctIndex;

          let bg: string = palette.backgroundElement;
          let borderColor: string = palette.border;
          let badgeBg: string = palette.surfaceSubtle;
          let badgeFg: string = palette.textSecondary;
          let statusIcon: 'check-circle' | 'cancel' | null = null;
          let statusColor: string = palette.success;

          if (isRevealed) {
            if (isCorrectOption) {
              bg = palette.successSoft;
              borderColor = palette.success;
              badgeBg = palette.success;
              badgeFg = '#FFFFFF';
              statusIcon = 'check-circle';
              statusColor = palette.success;
            } else if (isSelected && !isCorrectOption) {
              bg = palette.dangerSoft;
              borderColor = palette.danger;
              badgeBg = palette.danger;
              badgeFg = '#FFFFFF';
              statusIcon = 'cancel';
              statusColor = palette.danger;
            }
          } else if (isSelected) {
            bg = palette.backgroundSelected;
            borderColor = palette.primary;
            badgeBg = palette.primary;
            badgeFg = palette.primaryText;
          }

          return (
            <Pressable
              key={optIdx}
              accessibilityRole="button"
              disabled={isRevealed}
              onPress={() => handlePressOption(optIdx)}
              style={({ pressed }) => [
                styles.optionBtn,
                {
                  backgroundColor: bg,
                  borderColor,
                  opacity: pressed && !isRevealed ? 0.8 : 1,
                },
              ]}>
              <View style={[styles.optionNum, { backgroundColor: badgeBg }]}>
                <RtlText variant="caption" customColor={badgeFg} align="center">
                  {OPTION_LABELS[optIdx]}
                </RtlText>
              </View>

              <RtlText variant="bodyMedium" style={{ flex: 1 }}>
                {option}
              </RtlText>

              {statusIcon ? <AppIcon md={statusIcon} size={22} color={statusColor} /> : null}
            </Pressable>
          );
        })}
      </View>

      {/* Immediate Solution Box (shown right after answering) */}
      {isRevealed ? (
        <Card
          style={{
            backgroundColor:
              selectedIndex === question.correctIndex
                ? palette.successSoft
                : palette.backgroundElement,
            borderColor:
              selectedIndex === question.correctIndex ? palette.success : palette.primary,
            borderWidth: 1.5,
            gap: Spacing.two + 2,
          }}>
          <View style={styles.solutionHeader}>
            <AppIcon
              md={selectedIndex === question.correctIndex ? 'check-circle' : 'school'}
              size={22}
              color={
                selectedIndex === question.correctIndex ? palette.success : palette.primary
              }
            />
            <RtlText
              variant="section"
              customColor={
                selectedIndex === question.correctIndex ? palette.success : palette.primary
              }>
              {selectedIndex === question.correctIndex
                ? 'آفرین! پاسخ شما کاملاً درست بود'
                : `پاسخ صحیح: گزینه ${OPTION_LABELS[question.correctIndex]}`}
            </RtlText>
          </View>

          <View
            style={[
              styles.solutionBody,
              { backgroundColor: palette.backgroundElement, borderColor: palette.border },
            ]}>
            <RtlText variant="headline" color="primary" style={{ marginBottom: 4 }}>
              راه‌حل تشریحی:
            </RtlText>
            <RtlText variant="body" color="text" selectable>
              {question.explanation}
            </RtlText>
            <RtlText variant="caption" color="textMuted" style={{ marginTop: 8 }}>
              منبع: {question.reference}
            </RtlText>
          </View>

          {question.keyTip ? (
            <View
              style={[
                styles.tipBox,
                { backgroundColor: palette.goldSoft, borderColor: palette.gold },
              ]}>
              <View style={styles.tipHeader}>
                <AppIcon md="tips-and-updates" size={16} color={palette.gold} />
                <RtlText variant="caption" customColor={palette.gold}>
                  نکته طلایی آزمونی:
                </RtlText>
              </View>
              <RtlText variant="subhead" color="text" selectable>
                {question.keyTip}
              </RtlText>
            </View>
          ) : null}

          {relatedFormula ? (
            <View style={{ gap: Spacing.two }}>
              <Pressable
                accessibilityRole="button"
                onPress={() => setShowFormula((v) => !v)}
                style={({ pressed }) => [
                  styles.formulaToggle,
                  {
                    backgroundColor: palette.backgroundSelected,
                    borderColor: palette.primary,
                    opacity: pressed ? 0.75 : 1,
                  },
                ]}>
                <AppIcon md="functions" size={18} color={palette.primary} />
                <RtlText variant="headline" customColor={palette.primary} style={{ flex: 1 }}>
                  {showFormula
                    ? `بستن فرمول: ${relatedFormula.title}`
                    : `مشاهده فرمول مرتبط: ${relatedFormula.title}`}
                </RtlText>
                <AppIcon
                  md={showFormula ? 'expand-less' : 'expand-more'}
                  size={20}
                  color={palette.primary}
                />
              </Pressable>

              {showFormula ? (
                <View
                  style={[
                    styles.inlineFormula,
                    { backgroundColor: palette.formulaBg, borderColor: palette.formulaAccent },
                  ]}>
                  <RtlText variant="formula" customColor={palette.formulaText} selectable>
                    {relatedFormula.expression}
                  </RtlText>
                  <RtlText
                    variant="caption"
                    customColor={palette.formulaAccent}
                    style={{ marginTop: 8 }}>
                    نکته: {relatedFormula.examTrap}
                  </RtlText>
                </View>
              ) : null}
            </View>
          ) : null}
        </Card>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  badgesRow: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    flex: 1,
  },
  optionBtn: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderCurve: 'continuous',
    borderWidth: 1.5,
  },
  optionNum: {
    width: 30,
    height: 30,
    borderRadius: Radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  solutionHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.two,
  },
  solutionBody: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderCurve: 'continuous',
    borderWidth: 1,
  },
  formulaToggle: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: 10,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    borderCurve: 'continuous',
    borderWidth: 1,
  },
  inlineFormula: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderCurve: 'continuous',
    borderWidth: 1,
  },
  tipBox: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderCurve: 'continuous',
    borderWidth: 1,
    gap: 4,
  },
  tipHeader: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
  },
});
