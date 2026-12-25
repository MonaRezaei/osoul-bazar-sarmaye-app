import { Stack, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { PodcastPlayer } from '@/components/podcast-player';
import { AppIcon } from '@/components/ui/app-icon';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { PrimaryButton } from '@/components/ui/primary-button';
import { RtlText } from '@/components/ui/rtl-text';
import { MaxContentWidth, Radius, Spacing, toPersianDigits } from '@/constants/theme';
import { getOptionEpisodeById, OPTIONS_EPISODES } from '@/data/options-course';
import { useProgress } from '@/hooks/use-progress';
import { useTheme } from '@/hooks/use-theme';

const OPTION_LABELS = ['۱', '۲', '۳', '۴'];

export function OptionDetailScreen({ episodeId }: { episodeId: string }) {
  const router = useRouter();
  const palette = useTheme();
  const { completedOptionEpisodes, toggleOptionEpisode } = useProgress();

  const episode = getOptionEpisodeById(episodeId) ?? OPTIONS_EPISODES[0];
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setQuizAnswers({});
  }, [episode.id]);

  const isDone = completedOptionEpisodes.includes(episode.id);
  const nextEpisode = OPTIONS_EPISODES.find((ep) => ep.number === episode.number + 1);

  return (
    <View style={{ flex: 1, backgroundColor: palette.background }}>
      <Stack.Screen
        options={{
          title: `اپیزود ${toPersianDigits(episode.number)} • ${episode.trackLabel}`,
        }}
      />

      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={styles.container}>
        {/* Title Banner */}
        <View style={{ gap: 6 }}>
          <View style={styles.badgesRow}>
            <Badge label={`اپیزود ${toPersianDigits(episode.number)} از ${toPersianDigits(OPTIONS_EPISODES.length)}`} tone="primary" />
            <Badge
              label={episode.trackLabel}
              tone={episode.track === 'commodity' ? 'gold' : 'neutral'}
            />
            {isDone ? <Badge label="تکمیل شده" tone="success" /> : null}
          </View>
          <RtlText variant="title">{episode.title}</RtlText>
          <RtlText variant="subhead" color="textSecondary">
            {episode.subtitle}
          </RtlText>
        </View>

        {/* Offline Audio Podcast Player */}
        <PodcastPlayer
          key={episode.id}
          title={episode.title}
          episodeLabel={`پادکست اپیزود ${toPersianDigits(episode.number)}`}
          source={episode.audioSource}
          fallbackDurationSeconds={episode.durationSeconds}
          transcript={episode.podcastTranscript}
        />

        {/* Intro Card */}
        <Card variant="subtle" style={{ gap: 6 }}>
          <View style={styles.inlineHeader}>
            <AppIcon md="auto-stories" size={18} color={palette.primary} />
            <RtlText variant="headline" customColor={palette.primary}>
              درسنامه روان این قسمت
            </RtlText>
          </View>
          <RtlText variant="body" color="text" selectable>
            {episode.intro}
          </RtlText>
        </Card>

        {/* Lesson Sections */}
        {episode.sections.map((sec, idx) => (
          <Card key={idx} style={{ gap: Spacing.md }}>
            <RtlText variant="section" customColor={palette.primary}>
              {sec.title}
            </RtlText>
            <RtlText variant="body" color="text" selectable>
              {sec.body}
            </RtlText>

            {sec.example ? (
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
                    مثال کاربردی:
                  </RtlText>
                </View>
                <RtlText variant="subhead" color="textSecondary" selectable>
                  {sec.example}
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
                  نکته کلیدی:
                </RtlText>
              </View>
              <RtlText variant="subhead" customColor={palette.text} selectable>
                {sec.keyTakeaway}
              </RtlText>
            </View>
          </Card>
        ))}

        {/* Mini Quiz */}
        <View style={{ gap: Spacing.md }}>
          <View style={styles.inlineHeader}>
            <AppIcon md="quiz" size={20} color={palette.primary} />
            <RtlText variant="section">سنجش سریع یادگیری این اپیزود</RtlText>
          </View>

          {episode.miniQuiz.map((q, qIdx) => {
            const selected = quizAnswers[q.id];
            const revealed = selected !== undefined;

            return (
              <Card key={q.id} style={{ gap: Spacing.md }}>
                <Badge label={`تمرین ${toPersianDigits(qIdx + 1)}`} tone="primary" />
                <RtlText variant="headline">{q.prompt}</RtlText>

                <View style={{ gap: 8 }}>
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selected === optIdx;
                    const isCorrect = optIdx === q.correctIndex;

                    let bg = palette.backgroundElement;
                    let border = palette.border;
                    if (revealed) {
                      if (isCorrect) {
                        bg = palette.successSoft;
                        border = palette.success;
                      } else if (isSelected) {
                        bg = palette.dangerSoft;
                        border = palette.danger;
                      }
                    }

                    return (
                      <Pressable
                        key={optIdx}
                        disabled={revealed}
                        onPress={() =>
                          setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        style={[
                          styles.optionRow,
                          { backgroundColor: bg, borderColor: border },
                        ]}>
                        <View
                          style={[
                            styles.optNum,
                            { backgroundColor: palette.surfaceSubtle },
                          ]}>
                          <RtlText variant="caption" color="textSecondary" align="center">
                            {OPTION_LABELS[optIdx]}
                          </RtlText>
                        </View>
                        <RtlText variant="subhead" color="text" style={{ flex: 1 }}>
                          {opt}
                        </RtlText>
                      </Pressable>
                    );
                  })}
                </View>

                {revealed ? (
                  <View
                    style={[
                      styles.calloutBox,
                      {
                        backgroundColor:
                          selected === q.correctIndex
                            ? palette.successSoft
                            : palette.dangerSoft,
                        borderRightColor:
                          selected === q.correctIndex ? palette.success : palette.danger,
                      },
                    ]}>
                    <RtlText
                      variant="caption"
                      customColor={
                        selected === q.correctIndex ? palette.success : palette.danger
                      }>
                      {selected === q.correctIndex
                        ? 'آفرین! پاسخ درست است'
                        : 'پاسخ نادرست — توضیح پاسخ صحیح:'}
                    </RtlText>
                    <RtlText variant="subhead" color="text">
                      {q.explanation}
                    </RtlText>
                  </View>
                ) : null}
              </Card>
            );
          })}
        </View>

        {/* Completion & Next Episode Controls */}
        <View style={{ gap: Spacing.two }}>
          <PrimaryButton
            title={isDone ? 'این اپیزود تکمیل شده است (لغو تیک)' : 'ثبت به عنوان مطالعه‌شده و شنیده‌شده'}
            icon={isDone ? 'check-circle' : 'done'}
            variant={isDone ? 'secondary' : 'primary'}
            onPress={() => toggleOptionEpisode(episode.id)}
          />

          {nextEpisode ? (
            <PrimaryButton
              title={`اپیزود بعدی: ${nextEpisode.title}`}
              icon="arrow-back"
              variant="outline"
              onPress={() => router.replace(`/option/${nextEpisode.id}`)}
            />
          ) : (
            <PrimaryButton
              title="بازگشت به فهرست آموزش آپشن"
              icon="headphones"
              variant="outline"
              onPress={() => router.back()}
            />
          )}
        </View>
      </ScrollView>
    </View>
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
  badgesRow: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    gap: 6,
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
  optionRow: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: Spacing.two + 2,
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: 1.2,
  },
  optNum: {
    width: 26,
    height: 26,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
