import { useAudioPlayer, useAudioPlayerStatus, type AudioSource } from 'expo-audio';
import { useEffect, useState } from 'react';
import {
  type GestureResponderEvent,
  type LayoutChangeEvent,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import { AppIcon } from '@/components/ui/app-icon';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { RtlText } from '@/components/ui/rtl-text';
import { Radius, Spacing, toPersianDigits } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface PodcastPlayerProps {
  title: string;
  episodeLabel: string;
  source: AudioSource;
  fallbackDurationSeconds: number;
  transcript?: string;
}

const SPEED_OPTIONS = [1, 1.25, 1.5] as const;

function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(Number.isFinite(seconds) ? seconds : 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${toPersianDigits(String(m).padStart(2, '0'))}:${toPersianDigits(String(s).padStart(2, '0'))}`;
}

export function PodcastPlayer({
  title,
  episodeLabel,
  source,
  fallbackDurationSeconds,
  transcript,
}: PodcastPlayerProps) {
  const palette = useTheme();
  const player = useAudioPlayer(source, { updateInterval: 250 });
  const status = useAudioPlayerStatus(player);

  const [speedIdx, setSpeedIdx] = useState(0);
  const [barWidth, setBarWidth] = useState(0);
  const [showTranscript, setShowTranscript] = useState(false);

  const duration =
    status.duration && status.duration > 0 ? status.duration : fallbackDurationSeconds;
  const currentTime = Math.min(status.currentTime ?? 0, duration);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const isPlaying = Boolean(status.playing);

  useEffect(() => {
    setSpeedIdx(0);
    setShowTranscript(false);
  }, [source]);

  const handleTogglePlay = async () => {
    if (isPlaying) {
      player.pause();
      return;
    }
    if (status.didJustFinish || (duration > 0 && currentTime >= duration - 0.5)) {
      await player.seekTo(0);
    }
    player.play();
  };

  const handleSeekBy = async (deltaSec: number) => {
    const target = Math.max(0, Math.min(duration, currentTime + deltaSec));
    await player.seekTo(target);
  };

  const handleCycleSpeed = () => {
    const nextIdx = (speedIdx + 1) % SPEED_OPTIONS.length;
    setSpeedIdx(nextIdx);
    player.setPlaybackRate(SPEED_OPTIONS[nextIdx]);
  };

  const handleBarLayout = (e: LayoutChangeEvent) => {
    setBarWidth(e.nativeEvent.layout.width);
  };

  const handleBarPress = async (e: GestureResponderEvent) => {
    if (barWidth <= 0 || duration <= 0) return;
    const x = e.nativeEvent.locationX;
    const ratio = Math.max(0, Math.min(1, x / barWidth));
    await player.seekTo(ratio * duration);
  };

  const currentSpeed = SPEED_OPTIONS[speedIdx];
  const speedLabel =
    currentSpeed === 1 ? '۱x' : currentSpeed === 1.25 ? '۱/۲۵x' : '۱/۵x';

  return (
    <Card variant="highlighted" style={{ gap: Spacing.md }}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View style={[styles.coverIcon, { backgroundColor: palette.primary }]}>
          <AppIcon md="headphones" size={24} color={palette.primaryText} />
        </View>
        <View style={{ flex: 1, gap: 2 }}>
          <View style={styles.badgesRow}>
            <Badge label={episodeLabel} tone="primary" />
            <Badge label="پادکست آفلاین" tone="success" />
          </View>
          <RtlText variant="headline" numberOfLines={2}>
            {title}
          </RtlText>
        </View>
      </View>

      {/* Seekable Progress Bar (LTR standard audio timeline) */}
      <View style={{ gap: 6 }}>
        <Pressable
          accessibilityRole="adjustable"
          accessibilityLabel="نوار زمان پخش پادکست"
          onLayout={handleBarLayout}
          onPress={handleBarPress}
          hitSlop={10}
          style={[styles.track, { backgroundColor: palette.surfaceSubtle }]}>
          <View
            style={[
              styles.trackFill,
              {
                width: `${progressPct}%`,
                backgroundColor: palette.primary,
              },
            ]}
          />
        </Pressable>

        <View style={styles.timeRow}>
          <RtlText variant="caption" color="textMuted" align="left">
            {formatClock(currentTime)}
          </RtlText>
          <RtlText variant="caption" color="textMuted" align="right">
            {formatClock(duration)}
          </RtlText>
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controlsRow}>
        {/* Speed Button */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="تغییر سرعت پخش"
          onPress={handleCycleSpeed}
          style={({ pressed }) => [
            styles.pillBtn,
            {
              backgroundColor: palette.backgroundElement,
              borderColor: palette.border,
              opacity: pressed ? 0.75 : 1,
            },
          ]}>
          <RtlText variant="caption" customColor={palette.primary} align="center">
            {speedLabel}
          </RtlText>
        </Pressable>

        <View style={styles.transportGroup}>
          {/* Back 15s */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="۱۵ ثانیه به عقب"
            onPress={() => handleSeekBy(-15)}
            style={({ pressed }) => [
              styles.smallBtn,
              {
                backgroundColor: palette.backgroundElement,
                borderColor: palette.border,
                opacity: pressed ? 0.75 : 1,
              },
            ]}>
            <AppIcon md="replay-10" size={22} color={palette.text} />
          </Pressable>

          {/* Main Play / Pause */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={isPlaying ? 'توقف پادکست' : 'پخش پادکست'}
            onPress={handleTogglePlay}
            style={({ pressed }) => [
              styles.playBtn,
              {
                backgroundColor: palette.primary,
                opacity: pressed ? 0.85 : 1,
              },
            ]}>
            <AppIcon
              md={isPlaying ? 'pause' : 'play-arrow'}
              size={30}
              color={palette.primaryText}
            />
          </Pressable>

          {/* Forward 15s */}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="۱۵ ثانیه به جلو"
            onPress={() => handleSeekBy(15)}
            style={({ pressed }) => [
              styles.smallBtn,
              {
                backgroundColor: palette.backgroundElement,
                borderColor: palette.border,
                opacity: pressed ? 0.75 : 1,
              },
            ]}>
            <AppIcon md="forward-10" size={22} color={palette.text} />
          </Pressable>
        </View>

        {/* Transcript Toggle */}
        {transcript ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => setShowTranscript((v) => !v)}
            style={({ pressed }) => [
              styles.pillBtn,
              {
                backgroundColor: showTranscript
                  ? palette.primary
                  : palette.backgroundElement,
                borderColor: showTranscript ? palette.primary : palette.border,
                opacity: pressed ? 0.75 : 1,
              },
            ]}>
            <RtlText
              variant="caption"
              customColor={showTranscript ? palette.primaryText : palette.textSecondary}
              align="center">
              متن صدا
            </RtlText>
          </Pressable>
        ) : (
          <View style={{ width: 52 }} />
        )}
      </View>

      {/* Collapsible Transcript */}
      {transcript && showTranscript ? (
        <View
          style={[
            styles.transcriptBox,
            {
              backgroundColor: palette.backgroundElement,
              borderColor: palette.border,
            },
          ]}>
          <RtlText variant="caption" customColor={palette.primary}>
            متن کامل این اپیزود پادکست:
          </RtlText>
          <RtlText variant="subhead" color="textSecondary" selectable>
            {transcript}
          </RtlText>
        </View>
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.md,
  },
  coverIcon: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgesRow: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: 6,
  },
  track: {
    height: 10,
    borderRadius: Radius.full,
    overflow: 'hidden',
    flexDirection: 'row',
    width: '100%',
  },
  trackFill: {
    height: '100%',
    borderRadius: Radius.full,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  transportGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  playBtn: {
    width: 54,
    height: 54,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallBtn: {
    width: 40,
    height: 40,
    borderRadius: Radius.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillBtn: {
    minWidth: 54,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: Radius.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  transcriptBox: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1,
    gap: 6,
  },
});
