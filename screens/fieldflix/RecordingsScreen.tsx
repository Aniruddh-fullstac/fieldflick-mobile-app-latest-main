import { Paths } from '@/data/paths';
import { BG } from '@/screens/fieldflix/bundledBackgrounds';
import { getMyRecordings, getSharedWithMe } from '@/lib/fieldflix-api';
import { FF } from '@/screens/fieldflix/fonts';
import { FieldflixBottomNav } from '@/screens/fieldflix/BottomNav';
import { WebShell } from '@/screens/fieldflix/WebShell';
import { RECORDINGS_REC_LOCAL } from '@/screens/fieldflix/recordingsAssets';
import { WEB } from '@/screens/fieldflix/webDesign';
import { Image, type ImageSourcePropType } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

const REC_BG = '#020617';
const ACCENT = '#22C55E';

/** Fallback rows aligned with `web/src/screens/RecordingsScreen.tsx` when API is empty. */
const MY_RECORDINGS_MOCK = [
  {
    id: 'm1',
    title: 'TSG Sports Arena | Santacruz West',
    location: 'Santacruz West, Mumbai',
    when: 'Feb 27, 2026 | 04:57 PM',
    duration: '00:18',
    highlights: 40,
  },
  {
    id: 'm2',
    title: 'Velocity Padel Mumbai',
    location: 'Bandra East, Mumbai',
    when: 'Feb 26, 2026 | 06:30 PM',
    duration: '00:42',
    highlights: 18,
  },
] as const;

const SHARED_MOCK = [
  { id: 's1', title: 'Recordings #8116', highlights: 45, shareWith: 100 },
  { id: 's2', title: 'Recordings #8092', highlights: 12, shareWith: 24 },
] as const;

type TabId = 'my' | 'shared' | 'find';

export default function FieldflixRecordingsScreen() {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>('my');
  const [my, setMy] = useState<any[]>([]);
  const [shared, setShared] = useState<any[]>([]);

  const load = useCallback(async () => {
    try {
      const [a, b] = await Promise.all([getMyRecordings(), getSharedWithMe()]);
      setMy(Array.isArray(a) ? a : []);
      setShared(Array.isArray(b) ? b : []);
    } catch {
      setMy([]);
      setShared([]);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const myRows =
    my.length > 0
      ? my.map((s: any, i: number) => {
          const h = s?.highlights_count ?? s?.highlight_count ?? s?.highlights;
          const highlights =
            typeof h === 'number' ? h : h != null ? Number(h) : null;
          return {
            id: String(s?.id ?? i),
            title: s?.turf?.name ?? s?.recording_name ?? s?.name ?? 'Recording',
            location: s?.turf?.city ?? s?.location ?? '',
            when: s?.created_at ? String(s.created_at) : '',
            duration: '—',
            highlights: Number.isFinite(highlights as number) ? (highlights as number) : null,
          };
        })
      : MY_RECORDINGS_MOCK.map((r) => ({ ...r, highlights: r.highlights }));

  const sharedRows =
    shared.length > 0
      ? shared.map((s: any, i: number) => ({
          id: String(s?.id ?? i),
          title: s?.recording?.name ?? 'Shared recording',
          highlights: 0,
          shareWith: 0,
        }))
      : SHARED_MOCK.map((r) => ({ ...r }));

  return (
    <WebShell backgroundColor={REC_BG}>
      <View style={styles.flex}>
        <View style={styles.head}>
          <View style={styles.headLeft}>
            <Pressable
              accessibilityLabel="Back to home"
              onPress={() => router.push(Paths.home)}
              style={styles.logoBtn}
            >
              <Image source={RECORDINGS_REC_LOCAL.headLogo} style={{ width: 24, height: 24 }} resizeMode="cover" />
            </Pressable>
            <Text style={styles.headTitle}>Recordings</Text>
          </View>
          <Pressable accessibilityLabel="Filter">
            <Image source={RECORDINGS_REC_LOCAL.headFilter} style={{ width: 24, height: 24 }} resizeMode="cover" />
          </Pressable>
        </View>

        <View style={styles.segOuter}>
          <View style={styles.segTrack}>
            <SegTab
              active={tab === 'my'}
              onPress={() => setTab('my')}
              iconSource={RECORDINGS_REC_LOCAL.tabMy}
              label="My Recordings"
            />
            <SegTab
              active={tab === 'shared'}
              onPress={() => setTab('shared')}
              iconSource={RECORDINGS_REC_LOCAL.tabShared}
              label="Shared Recordings"
            />
            <SegTab
              active={tab === 'find'}
              onPress={() => setTab('find')}
              iconSource={RECORDINGS_REC_LOCAL.tabFind}
              label="Find Recordings"
            />
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.main} showsVerticalScrollIndicator={false}>
          {tab === 'my' &&
            myRows.map((row) => (
              <View key={row.id} style={styles.myRow}>
                <View style={styles.thumb}>
                  <Image source={BG.arena} style={StyleSheet.absoluteFillObject} resizeMode="cover" />
                  <View style={styles.thumbBar} />
                  <Text style={styles.thumbDur}>{row.duration}</Text>
                  <Pressable style={styles.thumbShare}>
                    <MaterialCommunityIcons name="share-variant" size={16} color="#fff" />
                  </Pressable>
                  <View style={styles.playOverlay}>
                    <View style={styles.playCircle}>
                      <MaterialCommunityIcons name="play" size={22} color="#0a0a0a" />
                    </View>
                  </View>
                </View>
                <View style={styles.myBody}>
                  <Text style={styles.myTitle}>{row.title}</Text>
                  <View style={styles.myLine}>
                    <MaterialCommunityIcons name="map-marker" size={14} color={ACCENT} />
                    <Text style={styles.myLineText} numberOfLines={1}>
                      {row.location}
                    </Text>
                  </View>
                  <View style={styles.myLine}>
                    <MaterialCommunityIcons name="calendar" size={14} color={ACCENT} />
                    <Text style={[styles.myLineText, { color: 'rgba(255,255,255,0.65)' }]}>{row.when}</Text>
                  </View>
                  {row.highlights != null && (
                    <View style={styles.myLine}>
                      <MaterialCommunityIcons name="trophy" size={14} color={ACCENT} />
                      <Text style={{ color: ACCENT, fontFamily: FF.semiBold, fontSize: 13 }}>
                        {row.highlights} Highlights
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            ))}

          {tab === 'shared' &&
            sharedRows.map((card) => (
              <LinearGradient
                key={card.id}
                colors={['#0f172a', '#020617']}
                style={styles.sharedGradient}
              >
                <Text style={styles.sharedTitle}>{card.title}</Text>
                <Text style={styles.sharedMeta}>No location available</Text>
                <View style={styles.sharedPills}>
                  <View style={styles.pill}>
                    <MaterialCommunityIcons name="trophy" size={16} color={ACCENT} />
                    <Text style={styles.pillText}>{card.highlights} Highlights</Text>
                  </View>
                  <View style={styles.pill}>
                    <Text style={styles.pillText}>Share with : {card.shareWith}</Text>
                  </View>
                </View>
              </LinearGradient>
            ))}

          {tab === 'find' && (
            <View style={styles.findWrap}>
              <Image source={RECORDINGS_REC_LOCAL.hero} style={styles.findHero} resizeMode="cover" />
              <LinearGradient
                colors={['transparent', 'rgba(2,6,23,0.95)']}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.findInner}>
                <View style={styles.findBadge}>
                  <Image
                    source={RECORDINGS_REC_LOCAL.gameFinderIcon}
                    style={{ width: 20, height: 20 }}
                    resizeMode="contain"
                  />
                  <Text style={styles.findBadgeText}>Game Finder</Text>
                </View>
                <Text style={styles.findHead}>
                  Missed your <Text style={styles.findEm}>game?</Text>
                </Text>
                <Text style={styles.findSub}>
                  Enter your match details and find your recording instantly.
                </Text>
              </View>
            </View>
          )}
        </ScrollView>

        <FieldflixBottomNav active="recordings" />
      </View>
    </WebShell>
  );
}

function SegTab({
  active,
  onPress,
  iconSource,
  label,
}: {
  active: boolean;
  onPress: () => void;
  iconSource: ImageSourcePropType;
  label: string;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.segTab, active && styles.segTabActive]}>
      <Image source={iconSource} style={{ width: 24, height: 24 }} resizeMode="contain" />
      <Text style={[styles.segLabel, active && styles.segLabelActive]} numberOfLines={2}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 4,
    maxWidth: 402,
    alignSelf: 'center',
    width: '100%',
  },
  headLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, minWidth: 0 },
  logoBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 3,
  },
  headTitle: {
    fontFamily: FF.bold,
    fontSize: 20,
    lineHeight: 27,
    color: WEB.white,
  },
  segOuter: {
    paddingHorizontal: 16,
    marginTop: 20,
    maxWidth: 402,
    alignSelf: 'center',
    width: '100%',
  },
  segTrack: {
    flexDirection: 'row',
    borderRadius: 20,
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    padding: 5,
    minHeight: 70,
  },
  segTab: {
    flex: 1,
    minHeight: 60,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: 16,
    paddingHorizontal: 4,
  },
  segTabActive: {
    backgroundColor: 'rgba(34, 197, 94, 0.18)',
  },
  segLabel: {
    fontFamily: FF.medium,
    fontSize: 9,
    textAlign: 'center',
    color: 'rgba(255,255,255,0.55)',
  },
  segLabelActive: {
    color: ACCENT,
    fontFamily: FF.semiBold,
  },
  main: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 200,
    maxWidth: 402,
    alignSelf: 'center',
    width: '100%',
    gap: 14,
  },
  myRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 8,
  },
  thumb: {
    width: 112,
    height: 132,
    borderRadius: 14,
    overflow: 'hidden',
  },
  thumbBar: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: ACCENT,
  },
  thumbDur: {
    position: 'absolute',
    top: 8,
    right: 8,
    fontFamily: FF.bold,
    fontSize: 11,
    color: ACCENT,
  },
  thumbShare: {
    position: 'absolute',
    top: 8,
    left: 8,
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.95)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  myBody: { flex: 1, minWidth: 0, justifyContent: 'center' },
  myTitle: {
    fontFamily: FF.bold,
    fontSize: 15,
    color: WEB.white,
  },
  myLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
  },
  myLineText: {
    flex: 1,
    fontFamily: FF.regular,
    fontSize: 12,
    color: WEB.white,
  },
  /** Duplicate radius on gradient fixes Android clipping; matches web card chrome */
  sharedGradient: {
    borderRadius: WEB.recordingsSharedCardRadius,
    overflow: 'hidden',
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  sharedTitle: {
    fontFamily: FF.bold,
    fontSize: 16,
    color: WEB.white,
  },
  sharedMeta: {
    marginTop: 6,
    fontFamily: FF.regular,
    fontSize: 13,
    color: 'rgba(255,255,255,0.55)',
  },
  sharedPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: WEB.pillRadius,
    backgroundColor: 'rgba(34,197,94,0.12)',
  },
  pillText: {
    fontFamily: FF.medium,
    fontSize: 12,
    color: WEB.white,
  },
  findWrap: {
    minHeight: 220,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
  },
  findHero: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  findInner: {
    padding: 20,
    justifyContent: 'flex-end',
    minHeight: 220,
  },
  findBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: WEB.pillRadius,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  findBadgeText: {
    fontFamily: FF.semiBold,
    fontSize: 12,
    color: WEB.white,
  },
  findHead: {
    marginTop: 12,
    fontFamily: FF.bold,
    fontSize: 22,
    color: WEB.white,
  },
  findEm: {
    fontStyle: 'italic',
    color: ACCENT,
  },
  findSub: {
    marginTop: 8,
    fontFamily: FF.regular,
    fontSize: 14,
    color: 'rgba(255,255,255,0.75)',
    lineHeight: 20,
  },
});
