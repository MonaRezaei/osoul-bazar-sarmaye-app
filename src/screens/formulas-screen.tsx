import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FormulaCard } from '@/components/formula-card';
import { AppIcon } from '@/components/ui/app-icon';
import { Card } from '@/components/ui/card';
import { PrimaryButton } from '@/components/ui/primary-button';
import { RtlText } from '@/components/ui/rtl-text';
import {
  BottomTabInset,
  FontFamilies,
  MaxContentWidth,
  Radius,
  Spacing,
  toPersianDigits,
} from '@/constants/theme';
import { CHAPTERS } from '@/data/chapters';
import { FORMULAS } from '@/data/formulas';
import type { ChapterId } from '@/data/types';
import { useProgress } from '@/hooks/use-progress';
import { useTheme } from '@/hooks/use-theme';

type FormulaFilter = 'all' | 'bookmarked' | ChapterId;

const FORMULA_CHAPTERS = CHAPTERS.filter((ch) =>
  FORMULAS.some((f) => f.chapterId === ch.id)
);

export function FormulasScreen() {
  const palette = useTheme();
  const { progress, toggleFormulaBookmark } = useProgress();

  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FormulaFilter>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULAS.filter((item) => {
      if (filter === 'bookmarked' && !progress.formulaBookmarks.includes(item.id)) {
        return false;
      }
      if (filter !== 'all' && filter !== 'bookmarked' && item.chapterId !== filter) {
        return false;
      }
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.englishTitle.toLowerCase().includes(q) ||
        item.expression.toLowerCase().includes(q) ||
        item.purpose.toLowerCase().includes(q)
      );
    });
  }, [query, filter, progress.formulaBookmarks]);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          styles.container,
          { paddingBottom: BottomTabInset + Spacing.four },
        ]}>
        <View style={{ gap: 4 }}>
          <RtlText variant="hero">بانک فرمول‌های آزمون</RtlText>
          <RtlText variant="subhead" color="textSecondary">
            {toPersianDigits(FORMULAS.length)} فرمول ضروری آزمون اصول بازار سرمایه با توضیح کاربرد، متغیرها و مثال عددی حل‌شده
          </RtlText>
        </View>

        {/* Search Input */}
        <View
          style={[
            styles.searchWrap,
            {
              backgroundColor: palette.backgroundElement,
              borderColor: palette.border,
            },
          ]}>
          <AppIcon md="search" size={20} color={palette.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="جستجوی فرمول (مثلاً دوپونت، NPV، گوردون، شارپ...)"
            placeholderTextColor={palette.textMuted}
            style={[
              styles.searchInput,
              { color: palette.text, fontFamily: FontFamilies.regular },
            ]}
          />
          {query.length > 0 ? (
            <Pressable onPress={() => setQuery('')} hitSlop={8}>
              <AppIcon md="close" size={18} color={palette.textMuted} />
            </Pressable>
          ) : null}
        </View>

        {/* Chapter Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}>
          {(
            [
              { key: 'all' as FormulaFilter, label: `همه (${toPersianDigits(FORMULAS.length)})` },
              {
                key: 'bookmarked' as FormulaFilter,
                label: `نشان‌دار (${toPersianDigits(progress.formulaBookmarks.length)})`,
              },
              ...FORMULA_CHAPTERS.map((ch) => ({
                key: ch.id as FormulaFilter,
                label: ch.shortTitle,
              })),
            ] as const
          ).map((chip) => {
            const active = filter === chip.key;
            return (
              <Pressable
                key={chip.key}
                onPress={() => setFilter(chip.key)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? palette.primary : palette.backgroundElement,
                    borderColor: active ? palette.primary : palette.border,
                  },
                ]}>
                <RtlText
                  variant="caption"
                  customColor={active ? palette.primaryText : palette.textSecondary}>
                  {chip.label}
                </RtlText>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Results */}
        {filtered.length === 0 ? (
          <Card style={{ alignItems: 'center', gap: Spacing.md, paddingVertical: Spacing.five }}>
            <AppIcon md="search-off" size={44} color={palette.textMuted} />
            <RtlText variant="section" align="center">
              فرمولی با این مشخصات پیدا نشد
            </RtlText>
            <PrimaryButton
              title="پاک کردن فیلترها"
              variant="secondary"
              onPress={() => {
                setQuery('');
                setFilter('all');
              }}
            />
          </Card>
        ) : (
          filtered.map((formula) => (
            <FormulaCard
              key={formula.id}
              formula={formula}
              isBookmarked={progress.formulaBookmarks.includes(formula.id)}
              onToggleBookmark={() => toggleFormulaBookmark(formula.id)}
            />
          ))
        )}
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
  searchWrap: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.two,
    borderRadius: Radius.md,
    borderCurve: 'continuous',
    borderWidth: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    textAlign: 'right',
    writingDirection: 'rtl',
    padding: 0,
  },
  chipsRow: {
    flexDirection: 'row-reverse',
    gap: Spacing.two,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
});
