import { Paths } from '@/data/paths';
import { getMyRecordings } from '@/lib/fieldflix-api';
import { FF } from '@/screens/fieldflix/fonts';
import { FieldflixBottomNav } from '@/screens/fieldflix/BottomNav';
import { WebShell } from '@/screens/fieldflix/WebShell';
import { BG } from '@/screens/fieldflix/bundledBackgrounds';
import { SESSIONS_BACK_ARROW, SESSIONS_ROW, type SessionRowLocal } from '@/screens/fieldflix/sessionsData';
import { WEB } from '@/screens/fieldflix/webDesign';
import { formatRecordingListWhen, sportLabelFromTurf } from '@/utils/recordingDisplay';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

/** 21px / 372px — right inset for play + Completed (web `SessionsScreen.tsx`) */
const CARD_PAD_X_PCT = (21 / 372) * 100;

function pickTemplateForSport(sport: string): SessionRowLocal {
  const s = sport.toLowerCase();
  if (s.includes('badminton')) return SESSIONS_ROW[1];
  if (s.includes('tennis')) return SESSIONS_ROW[2];
  if (s.includes('basketball')) return SESSIONS_ROW[3];
  if (s.includes('cricket')) return SESSIONS_ROW[4] ?? SESSIONS_ROW[0];
  return SESSIONS_ROW[0];
}

function mapRecordingToSessionRow(r: any): SessionRowLocal {
  const sup = r?.turf?.sports_supported;
  const sport = sportLabelFromTurf(
    Array.isArray(sup) ? sup.map((x: unknown) => String(x)) : undefined,
  );
  const t = pickTemplateForSport(sport);
  const when = formatRecordingListWhen(r?.startTime);
  const cityLine = [r?.turf?.city, r?.turf?.state].filter(Boolean).join(', ');
  const area = cityLine || r?.turf?.address_line || r?.turf?.location || '—';
  return {
    id: String(r.id),
    sport,
    arena: r?.turf?.name ?? 'Arena',
    area,
    when,
    sportIcon: t.sportIcon,
    pinIcon: t.pinIcon,
    clockIcon: t.clockIcon,
    playIcon: t.playIcon,
  };
}

/** List layout from `web/src/screens/SessionsScreen.tsx`; rows from `GET /recording/my-recordings`. */
export default function FieldflixSessionsScreen() {
  const router = useRouter();
  const [rows, setRows] = useState<SessionRowLocal[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const list = await getMyRecordings();
      const arr = Array.isArray(list) ? list : [];
      const completed = arr.filter(
        (r: any) => String(r?.status ?? '').toLowerCase() === 'completed',
      );
      setRows(completed.map(mapRecordingToSessionRow));
    } catch {
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <WebShell backgroundColor={WEB.sessionsBg}>
      <View style={styles.flex}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.pad}>
            <View style={styles.header}>
              <Pressable
                onPress={() => router.push(Paths.home)}
                accessibilityLabel="Back to home"
                style={styles.backBtn}
              >
                <Image source={SESSIONS_BACK_ARROW} style={{ width: 24, height: 24 }} resizeMode="cover" />
              </Pressable>
              <Text style={styles.headerTitle}>Sessions</Text>
            </View>

            <View style={styles.section}>
              <View style={styles.completedStrip}>
                <Text style={styles.completedText}>Completed Sessions</Text>
              </View>

              {loading ? (
                <View style={styles.loading}>
                  <ActivityIndicator size="large" color={WEB.green} />
                </View>
              ) : rows.length === 0 ? (
                <Text style={styles.empty}>
                  No completed sessions yet. Finish a recording to see it here.
                </Text>
              ) : (
                <View style={styles.cards}>
                  {rows.map((row) => (
                    <SessionCard key={row.id} row={row} />
                  ))}
                </View>
              )}
            </View>
          </View>
        </ScrollView>
        <FieldflixBottomNav active="sessions" />
      </View>
    </WebShell>
  );
}

function SessionCard({ row }: { row: SessionRowLocal }) {
  return (
    <View style={styles.card}>
      <Image source={BG.sessionCard} style={StyleSheet.absoluteFill} resizeMode="cover" />

      <View
        style={[
          styles.frameMain,
          {
            top: '11.52%',
            left: '5.11%',
            width: '66.4%',
            height: '75.76%',
          },
        ]}
      >
        <View style={styles.sportRow}>
          <View style={styles.sportIconBg}>
            <Image source={row.sportIcon} style={{ width: 24, height: 24 }} resizeMode="contain" />
          </View>
          <Text style={styles.sportName} numberOfLines={1}>
            {row.sport}
          </Text>
        </View>

        <View style={styles.arenaRow}>
          <Text style={styles.arenaText} numberOfLines={1}>
            {row.arena}
          </Text>
        </View>

        <View style={styles.metaCol}>
          <View style={styles.metaLine}>
            <Image source={row.pinIcon} style={styles.metaIcon} resizeMode="cover" />
            <Text style={styles.metaText} numberOfLines={1}>
              {row.area}
            </Text>
          </View>
          <View style={styles.metaLine}>
            <Image source={row.clockIcon} style={styles.metaIcon} resizeMode="cover" />
            <Text style={styles.metaText} numberOfLines={1}>
              {row.when}
            </Text>
          </View>
        </View>
      </View>

      {row.playIcon ? (
        <Pressable
          style={[styles.playBtn, { top: '11.52%', right: `${CARD_PAD_X_PCT}%` }]}
          accessibilityLabel="Share or play session"
        >
          <Image source={row.playIcon} style={{ width: 24, height: 24 }} resizeMode="contain" />
        </Pressable>
      ) : null}

      <View
        style={[
          styles.completedBadge,
          {
            bottom: `${(21 / 165) * 100}%`,
            right: `${CARD_PAD_X_PCT}%`,
          },
        ]}
      >
        <Text style={styles.completedBadgeText}>Completed</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 200,
  },
  pad: {
    paddingHorizontal: 15,
    paddingBottom: 40,
  },
  header: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backBtn: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    height: 27,
    fontFamily: FF.bold,
    fontSize: 20,
    lineHeight: 27,
    color: WEB.white,
  },
  section: {
    marginTop: 30,
    gap: 40,
  },
  completedStrip: {
    width: '100%',
    borderBottomWidth: 2,
    borderBottomColor: WEB.green,
    paddingBottom: 10,
  },
  completedText: {
    textAlign: 'center',
    fontFamily: FF.semiBold,
    fontSize: 15,
    lineHeight: 20,
    color: WEB.white,
  },
  loading: {
    paddingVertical: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    fontFamily: FF.regular,
    fontSize: 14,
    lineHeight: 20,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
    paddingVertical: 24,
    paddingHorizontal: 8,
  },
  cards: {
    width: '100%',
    alignItems: 'center',
    gap: 30,
  },
  card: {
    position: 'relative',
    height: 165,
    width: '100%',
    maxWidth: 372,
    borderRadius: 20,
    overflow: 'hidden',
  },
  frameMain: {
    position: 'absolute',
    zIndex: 1,
    gap: 12,
  },
  sportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    height: 42,
  },
  sportIconBg: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(34, 197, 94, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sportName: {
    height: 27,
    fontFamily: FF.semiBold,
    fontSize: 20,
    lineHeight: 27,
    color: WEB.white,
  },
  arenaRow: {
    height: 22,
    width: '100%',
    justifyContent: 'center',
  },
  arenaText: {
    fontFamily: FF.semiBold,
    fontSize: 16,
    lineHeight: 22,
    color: WEB.white,
  },
  metaCol: {
    height: 37,
    width: 163,
    maxWidth: '100%',
    gap: 5,
    justifyContent: 'center',
  },
  metaLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  metaIcon: {
    width: 15,
    height: 15,
  },
  metaText: {
    flex: 1,
    fontFamily: FF.semiBold,
    fontSize: 12,
    lineHeight: 16,
    color: WEB.muted,
  },
  playBtn: {
    position: 'absolute',
    zIndex: 2,
    width: 45,
    height: 42,
    borderRadius: 20,
    paddingTop: 9,
    paddingRight: 10,
    paddingBottom: 9,
    paddingLeft: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedBadge: {
    position: 'absolute',
    zIndex: 2,
    height: 29,
    width: 94,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: 'rgba(34, 197, 94, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedBadgeText: {
    fontFamily: FF.semiBold,
    fontSize: 14,
    lineHeight: 19,
    color: WEB.green,
  },
});
