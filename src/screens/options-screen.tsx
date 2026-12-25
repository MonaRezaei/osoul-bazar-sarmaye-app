import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppIcon } from '@/components/ui/app-icon';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { RtlText } from '@/components/ui/rtl-text';
import {
  BottomTabInset,
  MaxContentWidth,
  Radius,
  Spacing,
  toPersianDigits,
} from '@/constants/theme';
import { OPTIONS_EPISODES, type OptionTrack } from '@/data/options-course';
import { useProgress } from '@/hooks/use-progress';
import { useTheme } from '@/hooks/use-theme';

function formatMinSec(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${toPersianDigits(m)}:${toPersianDigits(String(s).padStart(2, '0'))}`;
}

export function OptionsScreen() {
  const router = useRouter();
  const palette = useTheme();
  const { completedOptionEpisodes } = useProgress();
  const [track, setTrack] = useState<OptionTrack>('all');

  const filtered = useMemo(() => {
    if (track === 'all') return OPTIONS_EPISODES;
    return OPTIONS_EPISODES.filter((ep) => ep.track === track);
  }, [track]);

  const totalDurationMinutes = Math.round(
    OPTIONS_EPISODES.reduce((sum, ep) => sum + ep.durationSeconds, 0) / 60
  );
  const completedCount = completedOptionEpisodes.length;
  const pct = Math.round((completedCount / OPTIONS_EPISODES.length) * 100);

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          styles.container,
          { paddingBottom: BottomTabInset + Spacing.four },
        ]}>
      {/* Hero Banner */}
      <View style={[styles.heroBox, { backgroundColor: palette.primary }]}>
        <View style={styles.heroTopRow}>
          <View style={[styles.heroIconWrap, { backgroundColor: 'rgba(255,255,255,0.18)' }]}>
            <AppIcon md="headphones" size={28} color={palette.primaryText} />
          </View>
          <View style={{ flex: 1, gap: 4 }}>
            <RtlText variant="caption" customColor={palette.primarySoft}>
              آموزش جامع + پادکست صوتی آفلاین
            </RtlText>
            <RtlText variant="title" customColor={palette.primaryText}>
              آپشن سهام و آپشن کالایی
            </RtlText>
          </View>
        </View>

        <RtlText variant="subhead" customColor={palette.primarySoft}>
          از صفر تا استراتژی‌های کاربردی بورس تهران و بورس کالای ایران (سکه، طلا و زعفران) — با {toPersianDigits(OPTIONS_EPISODES.length)} درسنامه روان و حدود {toPersianDigits(totalDurationMinutes)} دقیقه پادکست فارسی قابل پخش بدون اینترنت
        </RtlText>

        <View style={{ gap: 6 }}>
          <View style={styles.rowBetween}>
            <RtlText variant="caption" customColor={palette.primarySoft}>
              پیشرفت دوره آپشن
            </RtlText>
            <RtlText variant="caption" customColor={palette.primaryText}>
              {toPersianDigits(completedCount)} از {toPersianDigits(OPTIONS_EPISODES.length)} اپیزود ({toPersianDigits(pct)}٪)
            </RtlText>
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
                width: `${pct}%`,
                height: '100%',
                backgroundColor: '#FBBF24',
                borderRadius: Radius.full,
              }}
            />
          </View>
        </View>
      </View>

      {/* Filter Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}>
        {(
          [
            { key: 'all' as OptionTrack, label: `همه (${toPersianDigits(OPTIONS_EPISODES.length)})` },
            { key: 'stock' as OptionTrack, label: 'آپشن سهام' },
            { key: 'commodity' as OptionTrack, label: 'آپشن کالایی (سکه و طلا)' },
            { key: 'shared' as OptionTrack, label: 'پایه، یونانی‌ها و استراتژی' },
          ] as const
        ).map((item) => {
          const active = track === item.key;
          return (
            <Pressable
              key={item.key}
              onPress={() => setTrack(item.key)}
              style={[
                styles.filterChip,
                {
                  backgroundColor: active ? palette.primary : palette.backgroundElement,
                  borderColor: active ? palette.primary : palette.border,
                },
              ]}>
              <RtlText
                variant="caption"
                customColor={active ? palette.primaryText : palette.textSecondary}>
                {item.label}
              </RtlText>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Episodes List */}
      {filtered.map((ep) => {
        const done = completedOptionEpisodes.includes(ep.id);
        const trackTone =
          ep.track === 'commodity' ? 'gold' : ep.track === 'stock' ? 'primary' : 'neutral';

        return (
          <Pressable
            key={ep.id}
            accessibilityRole="button"
            onPress={() => router.push(`/option/${ep.id}`)}
            style={({ pressed }) => ({ opacity: pressed ? 0.85 : 1 })}>
            <Card
              style={{
                gap: Spacing.md,
                borderColor: done ? palette.success : palette.border,
              }}>
              <View style={styles.cardTop}>
                <View
                  style={[
                    styles.epNumberBox,
                    {
                      backgroundColor: done ? palette.successSoft : palette.backgroundSelected,
                    },
                  ]}>
                  {done ? (
                    <AppIcon md="check" size={22} color={palette.success} />
                  ) : (
                    <RtlText variant="section" customColor={palette.primary} align="center">
                      {toPersianDigits(ep.number)}
                    </RtlText>
                  )}
                </View>

                <View style={{ flex: 1, gap: 4 }}>
                  <View style={styles.badgesRow}>
                    <Badge label={ep.trackLabel} tone={trackTone} />
                    <Badge label={`پادکست ${formatMinSec(ep.durationSeconds)}`} tone="success" />
                    <Badge label={`${toPersianDigits(ep.readingMinutes)} دقیقه مطالعه`} tone="neutral" />
                  </View>
                  <RtlText variant="section">{ep.title}</RtlText>
                  <RtlText variant="caption" color="textMuted">
                    {ep.subtitle}
                  </RtlText>
                </View>
              </View>

              <View style={styles.cardFooter}>
                <View style={styles.playPrompt}>
                  <AppIcon md="play-circle-outline" size={20} color={palette.primary} />
                  <RtlText variant="caption" customColor={palette.primary}>
                    مطالعه درسنامه و گوش دادن به پادکست
                  </RtlText>
                </View>
                <RtlText variant="caption" color="textMuted">
                  + {toPersianDigits(ep.miniQuiz.length)} تست تمرینی
                </RtlText>
              </View>
            </Card>
          </Pressable>
        );
      })}
      </ScrollView>
    </SafeAreaView>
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
  heroBox: {
    borderRadius: Radius.xl,
    borderCurve: 'continuous',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  heroTopRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.md,
  },
  heroIconWrap: {
    width: 52,
    height: 52,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBetween: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  filterRow: {
    flexDirection: 'row-reverse',
    gap: 8,
    paddingVertical: 2,
  },
  filterChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: Radius.full,
    borderWidth: 1,
  },
  cardTop: {
    flexDirection: 'row-reverse',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  epNumberBox: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgesRow: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: 6,
  },
  cardFooter: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 2,
  },
  playPrompt: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 6,
  },
});
