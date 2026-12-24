import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';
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
import { CHAPTERS, CHAPTER_MAP, PASS_CHAPTER_MIN, PASS_TOTAL_MIN } from '@/data/chapters';
import { getQuestionsByChapter } from '@/data/questions';
import type { MockExamAttempt, Question } from '@/data/types';
import { useProgress } from '@/hooks/use-progress';
import { useTheme } from '@/hooks/use-theme';
import { evaluateMockExam } from '@/utils/exam-scoring';

type ExamPhase = 'setup' | 'running' | 'result';
type ExamSize = 'quick' | 'full' | 'official';

const OPTION_LABELS = ['۱', '۲', '۳', '۴'];

function pickBalancedQuestions(perChapter: number): Question[] {
  const result: Question[] = [];
  for (const ch of CHAPTERS) {
    const pool = [...getQuestionsByChapter(ch.id)];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    result.push(...pool.slice(0, perChapter));
  }
  return result;
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${toPersianDigits(String(m).padStart(2, '0'))}:${toPersianDigits(String(s).padStart(2, '0'))}`;
}

export function ExamScreen() {
  const palette = useTheme();
  const { progress, addMockAttempt } = useProgress();

  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [size, setSize] = useState<ExamSize>('full');
  const [hasNegativeMarking, setHasNegativeMarking] = useState(true);
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [latestResult, setLatestResult] = useState<MockExamAttempt | null>(null);
  const [showReviewList, setShowReviewList] = useState(false);

  const finishExam = (qs: Question[], ans: Record<string, number>, neg: boolean) => {
    const evaluated = evaluateMockExam(qs, ans, neg);
    setLatestResult(evaluated);
    addMockAttempt(evaluated);
    setPhase('result');
    setShowReviewList(false);
  };

  useEffect(() => {
    if (phase !== 'running') return;
    if (secondsLeft <= 0) {
      finishExam(examQuestions, answers, hasNegativeMarking);
      return;
    }
    const timer = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, secondsLeft]);

  const startExam = (selectedSize: ExamSize) => {
    const perChapter = selectedSize === 'official' ? 20 : selectedSize === 'full' ? 5 : 2;
    const picked = pickBalancedQuestions(perChapter);
    setSize(selectedSize);
    setExamQuestions(picked);
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(
      selectedSize === 'official' ? 180 * 60 : selectedSize === 'full' ? 45 * 60 : 20 * 60
    );
    setLatestResult(null);
    setPhase('running');
  };

  const currentQuestion = examQuestions[currentIdx];
  const answeredCount = useMemo(() => Object.keys(answers).length, [answers]);

  // ==================== 1. SETUP VIEW ====================
  if (phase === 'setup') {
    return (
      <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: palette.background }}>
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={[
            styles.container,
            { paddingBottom: BottomTabInset + Spacing.four },
          ]}>
          <View style={{ gap: 4 }}>
            <RtlText variant="hero">شبیه‌ساز آزمون رسمی</RtlText>
            <RtlText variant="subhead" color="textSecondary">
              ارزیابی واقعی با ضرایب رسمی (مجموع ۲۶)، نمره منفی یک‌سوم و تشخیص قبولی مشروط تک‌درس
            </RtlText>
          </View>

          {/* Negative Marking Toggle */}
          <Card style={{ gap: Spacing.two }}>
            <View style={styles.rowBetween}>
              <Switch
                value={hasNegativeMarking}
                onValueChange={setHasNegativeMarking}
                trackColor={{ false: palette.border, true: palette.primary }}
              />
              <View style={{ flex: 1, gap: 2 }}>
                <RtlText variant="headline">اعمال نمره منفی رسمی (۳ غلط = ۱ منفی)</RtlText>
                <RtlText variant="caption" color="textMuted">
                  مطابق اطلاعیه‌های رسمی سازمان بورس؛ برای مدیریت ریسک تست‌زنی توصیه می‌شود روشن باشد.
                </RtlText>
              </View>
            </View>
          </Card>

          {/* Exam Modes */}
          <Card variant="highlighted" style={{ gap: Spacing.md }}>
            <View style={styles.rowBetween}>
              <Badge label="مطابق آزمون اصلی سازمان بورس" tone="gold" />
              <RtlText variant="caption" color="textMuted">
                ۱۸۰ دقیقه • ۱۴۰ سوال
              </RtlText>
            </View>
            <RtlText variant="section">آزمون شبیه‌ساز استاندارد کامل (۱۴۰ سوالی)</RtlText>
            <RtlText variant="subhead" color="textSecondary">
              دقیقاً مشابه دفترچه رسمی سازمان بورس: ۲۰ سوال از هر یک از ۷ فصل در ۱۸۰ دقیقه با کارنامه رسمی، کف ۳۵٪ هر فصل و میانگین وزنی ۵۰٪ کل.
            </RtlText>
            <PrimaryButton
              title="شروع آزمون استاندارد ۱۴۰ سوالی"
              icon="workspace-premium"
              onPress={() => startExam('official')}
            />
          </Card>

          <Card style={{ gap: Spacing.md }}>
            <View style={styles.rowBetween}>
              <Badge label="پیشنهادی هفتگی" tone="primary" />
              <RtlText variant="caption" color="textMuted">
                ۴۵ دقیقه • ۳۵ سوال
              </RtlText>
            </View>
            <RtlText variant="section">آزمون جامع میان‌دوره‌ای (۳۵ سوالی)</RtlText>
            <RtlText variant="subhead" color="textSecondary">
              ۵ سوال تصادفی از هر یک از ۷ فصل آزمون همراه با صدور کارنامه کامل و پاسخنامه تشریحی همه سوالات در پایان.
            </RtlText>
            <PrimaryButton
              title="شروع آزمون جامع ۳۵ سوالی"
              variant="secondary"
              icon="play-arrow"
              onPress={() => startExam('full')}
            />
          </Card>

          <Card style={{ gap: Spacing.md }}>
            <View style={styles.rowBetween}>
              <Badge label="ارزیابی سریع" tone="primary" />
              <RtlText variant="caption" color="textMuted">
                ۲۰ دقیقه • ۱۴ سوال
              </RtlText>
            </View>
            <RtlText variant="section">آزمون سریع هفتگی (۱۴ سوالی)</RtlText>
            <RtlText variant="subhead" color="textSecondary">
              ۲ سوال تصادفی از هر فصل برای سنجش سریع آمادگی و مدیریت زمان در روزهای پرمشغله.
            </RtlText>
            <PrimaryButton
              title="شروع آزمون سریع ۱۴ سوالی"
              variant="secondary"
              icon="bolt"
              onPress={() => startExam('quick')}
            />
          </Card>

          {/* Past Mock History */}
          {progress.mockAttempts.length > 0 ? (
            <View style={{ gap: Spacing.md }}>
              <RtlText variant="section">کارنامه‌های اخیر شما</RtlText>
              {progress.mockAttempts.slice(0, 5).map((att) => (
                <Card key={att.id} padding={Spacing.md} style={{ gap: 6 }}>
                  <View style={styles.rowBetween}>
                    <Badge
                      label={att.status}
                      tone={
                        att.status === 'قبول قطعی'
                          ? 'success'
                          : att.status === 'قبول مشروط تک‌درس'
                            ? 'gold'
                            : 'danger'
                      }
                    />
                    <RtlText variant="headline" customColor={palette.primary}>
                      میانگین کل: {toPersianDigits(att.weightedScore)}٪
                    </RtlText>
                  </View>
                  <RtlText variant="caption" color="textMuted">
                    {toPersianDigits(att.totalQuestions)} سوال • {toPersianDigits(att.correct)} درست •{' '}
                    {toPersianDigits(att.wrong)} غلط • {toPersianDigits(att.unanswered)} نزده
                  </RtlText>
                </Card>
              ))}
            </View>
          ) : null}
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ==================== 2. RUNNING EXAM VIEW ====================
  if (phase === 'running' && currentQuestion) {
    const selected = answers[currentQuestion.id];
    const ch = CHAPTER_MAP[currentQuestion.chapterId];

    return (
      <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: palette.background }}>
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={[
            styles.container,
            { paddingBottom: BottomTabInset + Spacing.four },
          ]}>
          {/* Timer & Finish Header */}
          <Card padding={Spacing.md} style={{ gap: Spacing.two }}>
            <View style={styles.rowBetween}>
              <View style={styles.timerBadge}>
                <AppIcon md="timer" size={18} color={secondsLeft < 180 ? palette.danger : palette.primary} />
                <RtlText
                  variant="headline"
                  customColor={secondsLeft < 180 ? palette.danger : palette.primary}
                  style={{ fontVariant: ['tabular-nums'] }}>
                  {formatSeconds(secondsLeft)}
                </RtlText>
              </View>

              <Pressable
                onPress={() => finishExam(examQuestions, answers, hasNegativeMarking)}
                style={[styles.finishPill, { backgroundColor: palette.dangerSoft }]}>
                <RtlText variant="caption" customColor={palette.danger}>
                  پایان و صدور کارنامه
                </RtlText>
              </Pressable>
            </View>

            <View style={styles.rowBetween}>
              <RtlText variant="caption" color="textSecondary">
                سوال {toPersianDigits(currentIdx + 1)} از {toPersianDigits(examQuestions.length)} •{' '}
                {ch.shortTitle}
              </RtlText>
              <RtlText variant="caption" color="textMuted">
                پاسخ‌داده‌شده: {toPersianDigits(answeredCount)}
              </RtlText>
            </View>
            <ProgressBar
              progress={((currentIdx + 1) / examQuestions.length) * 100}
              color={palette.primary}
              height={6}
            />
          </Card>

          {/* Question Prompt */}
          <Card style={{ gap: Spacing.md }}>
            <Badge label={ch.title} tone="primary" />
            <RtlText variant="section" selectable>
              {currentQuestion.prompt}
            </RtlText>
          </Card>

          {/* Options (Tap again to clear selection — important for negative marking) */}
          <View style={{ gap: Spacing.two + 2 }}>
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selected === idx;
              return (
                <Pressable
                  key={idx}
                  onPress={() => {
                    setAnswers((prev) => {
                      if (prev[currentQuestion.id] === idx) {
                        const copy = { ...prev };
                        delete copy[currentQuestion.id];
                        return copy;
                      }
                      return { ...prev, [currentQuestion.id]: idx };
                    });
                  }}
                  style={[
                    styles.optionBtn,
                    {
                      backgroundColor: isSelected
                        ? palette.backgroundSelected
                        : palette.backgroundElement,
                      borderColor: isSelected ? palette.primary : palette.border,
                    },
                  ]}>
                  <View
                    style={[
                      styles.optionNum,
                      {
                        backgroundColor: isSelected ? palette.primary : palette.surfaceSubtle,
                      },
                    ]}>
                    <RtlText
                      variant="caption"
                      customColor={isSelected ? palette.primaryText : palette.textSecondary}
                      align="center">
                      {OPTION_LABELS[idx]}
                    </RtlText>
                  </View>
                  <RtlText variant="bodyMedium" style={{ flex: 1 }}>
                    {opt}
                  </RtlText>
                </Pressable>
              );
            })}
          </View>

          {hasNegativeMarking ? (
            <RtlText variant="caption" color="textMuted" align="center">
              برای «نزده گذاشتن» (جلوگیری از نمره منفی)، مجدداً روی گزینه انتخاب‌شده بزنید.
            </RtlText>
          ) : null}

          {/* Navigation Buttons */}
          <View style={styles.navRow}>
            {currentIdx === examQuestions.length - 1 ? (
              <PrimaryButton
                title="ثبت نهایی و مشاهده کارنامه"
                icon="done-all"
                style={{ flex: 1 }}
                onPress={() => finishExam(examQuestions, answers, hasNegativeMarking)}
              />
            ) : (
              <PrimaryButton
                title="سوال بعدی"
                icon="arrow-back"
                style={{ flex: 1 }}
                onPress={() => setCurrentIdx((i) => i + 1)}
              />
            )}
            <PrimaryButton
              title="قبلی"
              variant="outline"
              disabled={currentIdx === 0}
              onPress={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // ==================== 3. OFFICIAL REPORT CARD VIEW ====================
  const res = latestResult!;
  const verdictTone =
    res.status === 'قبول قطعی'
      ? palette.success
      : res.status === 'قبول مشروط تک‌درس'
        ? palette.gold
        : palette.danger;

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={[
          styles.container,
          { paddingBottom: BottomTabInset + Spacing.four },
        ]}>
        {/* Verdict Card */}
        <Card style={{ borderColor: verdictTone, borderWidth: 1.8, gap: Spacing.md }}>
          <View style={{ alignItems: 'center', gap: 6 }}>
            <AppIcon
              md={
                res.status === 'قبول قطعی'
                  ? 'verified'
                  : res.status === 'قبول مشروط تک‌درس'
                    ? 'info'
                    : 'trending-up'
              }
              size={48}
              color={verdictTone}
            />
            <RtlText variant="title" customColor={verdictTone} align="center">
              {res.status}
            </RtlText>
            <RtlText variant="hero" align="center">
              میانگین کل: {toPersianDigits(res.weightedScore)}٪
            </RtlText>
            <RtlText variant="caption" color="textMuted" align="center">
              حد نصاب کل: {toPersianDigits(PASS_TOTAL_MIN)}٪ • کف هر درس: {toPersianDigits(PASS_CHAPTER_MIN)}٪
              {res.hasNegativeMarking ? ' • با نمره منفی ۱/۳' : ' • بدون نمره منفی'}
            </RtlText>
          </View>

          {res.conditionalChapterId ? (
            <View style={[styles.conditionalBox, { backgroundColor: palette.goldSoft }]}>
              <RtlText variant="subhead" customColor={palette.gold}>
                میانگین کل شما بالای ۵۰٪ است و فقط در فصل «{CHAPTER_MAP[res.conditionalChapterId].shortTitle}» زیر ۳۵٪ (ولی بالای ۱۷/۵٪) شده‌اید؛ مطابق مصوبه سازمان بورس مشمول قبولی مشروط تک‌درس هستید.
              </RtlText>
            </View>
          ) : null}

          <View style={styles.tripleRow}>
            <View style={[styles.statPill, { backgroundColor: palette.successSoft }]}>
              <RtlText variant="headline" customColor={palette.success} align="center">
                {toPersianDigits(res.correct)}
              </RtlText>
              <RtlText variant="caption" customColor={palette.success} align="center">
                درست
              </RtlText>
            </View>
            <View style={[styles.statPill, { backgroundColor: palette.dangerSoft }]}>
              <RtlText variant="headline" customColor={palette.danger} align="center">
                {toPersianDigits(res.wrong)}
              </RtlText>
              <RtlText variant="caption" customColor={palette.danger} align="center">
                غلط
              </RtlText>
            </View>
            <View style={[styles.statPill, { backgroundColor: palette.surfaceSubtle }]}>
              <RtlText variant="headline" color="textSecondary" align="center">
                {toPersianDigits(res.unanswered)}
              </RtlText>
              <RtlText variant="caption" color="textMuted" align="center">
                نزده
              </RtlText>
            </View>
          </View>
        </Card>

        {/* Per-Chapter Breakdown */}
        <Card style={{ gap: Spacing.md }}>
          <RtlText variant="section">کارنامه تفکیکی ۷ فصل آزمون</RtlText>
          {CHAPTERS.map((ch) => {
            const sc = res.chapterScores[ch.id] ?? 0;
            const passed = sc >= PASS_CHAPTER_MIN;
            return (
              <View key={ch.id} style={{ gap: 6 }}>
                <View style={styles.rowBetween}>
                  <RtlText variant="bodyMedium">
                    {toPersianDigits(ch.order)}. {ch.shortTitle} (ضریب {toPersianDigits(ch.coefficient)})
                  </RtlText>
                  <RtlText
                    variant="headline"
                    customColor={passed ? palette.success : palette.danger}>
                    {toPersianDigits(sc)}٪
                  </RtlText>
                </View>
                <ProgressBar
                  progress={Math.max(0, sc)}
                  color={passed ? palette.success : palette.danger}
                  height={7}
                />
              </View>
            );
          })}
        </Card>

        {/* Review All Answers with Explanations */}
        <PrimaryButton
          title={showReviewList ? 'بستن پاسخنامه تشریحی آزمون' : 'مشاهده پاسخنامه تشریحی همه سوالات'}
          variant="secondary"
          icon="school"
          onPress={() => setShowReviewList((v) => !v)}
        />

        {showReviewList
          ? examQuestions.map((q, qIdx) => {
              const userSel = answers[q.id];
              const isCorrect = userSel === q.correctIndex;
              return (
                <Card
                  key={q.id}
                  style={{
                    gap: 8,
                    borderColor:
                      userSel === undefined
                        ? palette.border
                        : isCorrect
                          ? palette.success
                          : palette.danger,
                  }}>
                  <View style={styles.rowBetween}>
                    <Badge
                      label={
                        userSel === undefined
                          ? 'نزده'
                          : isCorrect
                            ? 'پاسخ درست'
                            : `غلط (انتخاب شما: گزینه ${OPTION_LABELS[userSel]})`
                      }
                      tone={userSel === undefined ? 'neutral' : isCorrect ? 'success' : 'danger'}
                    />
                    <RtlText variant="caption" color="textMuted">
                      سوال {toPersianDigits(qIdx + 1)} • {CHAPTER_MAP[q.chapterId].shortTitle}
                    </RtlText>
                  </View>
                  <RtlText variant="bodyMedium">{q.prompt}</RtlText>
                  <RtlText variant="headline" customColor={palette.success}>
                    پاسخ صحیح: گزینه {OPTION_LABELS[q.correctIndex]} — {q.options[q.correctIndex]}
                  </RtlText>
                  <RtlText variant="subhead" color="textSecondary">
                    {q.explanation}
                  </RtlText>
                </Card>
              );
            })
          : null}

        <PrimaryButton
          title="آزمون جدید"
          icon="replay"
          onPress={() => setPhase('setup')}
        />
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
  rowBetween: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  timerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  finishPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.full,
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
  navRow: {
    flexDirection: 'row-reverse',
    gap: Spacing.two,
  },
  conditionalBox: {
    padding: Spacing.md,
    borderRadius: Radius.md,
  },
  tripleRow: {
    flexDirection: 'row-reverse',
    gap: Spacing.two,
  },
  statPill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Radius.md,
    gap: 2,
  },
});
