import { Paths } from '@/data/paths';
import { getMyRecordings, getNotificationCount, getTurfsPage } from '@/lib/fieldflix-api';
import { FF } from '@/screens/fieldflix/fonts';
import { WEB_ARENA_CARDS, WEB_RECENT_SESSIONS } from '@/screens/fieldflix/homeWebParity';
import { WebShell } from '@/screens/fieldflix/WebShell';
import { WEB } from '@/screens/fieldflix/webDesign';
import { BG } from '@/screens/fieldflix/bundledBackgrounds';
import { heroGradientOverlay } from '@/screens/fieldflix/fieldflixUi';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image as ExpoImage } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { FieldflixBottomNav } from '@/screens/fieldflix/BottomNav';

const LOGO = require('@/assets/fieldflix-web/fieldflix_logo.png');
const NOTIF = require('@/assets/fieldflix-web/notification.png');
const PROFILE = require('@/assets/fieldflix-web/Profile icon.png');
const PICKLE = require('@/assets/fieldflix-web/pickleball.png');
const PADEL = require('@/assets/fieldflix-web/padel.png');
const COMING = require('@/assets/fieldflix-web/coming-soon.png');
const ACTIVITY = require('@/assets/fieldflix-web/Activity.png');
const AUTO_H = require('@/assets/fieldflix-web/autohiglhight.png');
const CAM_BTN = require('@/assets/fieldflix-web/cam-button.png');
const RECENT_SESSION_ICON = require('@/assets/fieldflix-web/recentsession.png');

type TurfRow = {
  id: string;
  name?: string;
  city?: string;
  address_line?: string;
  hourly_rate?: string | number;
};

type ArenaRow = {
  id: string;
  name: string;
  location: string;
  status: string;
  rating: number;
  distanceKm: number;
  pricePerHr: number;
};

type RecentRow = {
  id: string;
  arenaName: string;
  location: string;
  timeLabel: string;
  thumbTime: string;
  score: number;
};

function mapTurfToArena(t: TurfRow, i: number): ArenaRow {
  const raw = t.hourly_rate;
  let price = 200;
  if (typeof raw === 'number') price = raw;
  else if (typeof raw === 'string') {
    const n = parseFloat(raw.replace(/[^\d.]/g, ''));
    if (!Number.isNaN(n)) price = n;
  }
  const loc = (t.city ?? t.address_line ?? '').split(',')[0]?.trim() || '—';
  return {
    id: String(t.id ?? i),
    name: t.name ?? 'Arena',
    location: loc,
    status: 'Indoor • Available Now',
    rating: 4.5,
    distanceKm: 1.2 + (i % 6) * 0.35,
    pricePerHr: price,
  };
}

function mapRecordingToRecent(s: any, idx: number): RecentRow {
  const d = s?.created_at ? new Date(String(s.created_at)) : null;
  const valid = d != null && !Number.isNaN(d.getTime());
  const thumbTime = valid
    ? `${String(d!.getHours()).padStart(2, '0')}:${String(d!.getMinutes()).padStart(2, '0')}`
    : '--:--';
  const timeLabel = valid
    ? d!.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
    : '';
  const highlights = s?.highlights_count ?? s?.highlight_count ?? s?.highlights ?? s?.tags_count ?? 0;
  const score = typeof highlights === 'number' ? highlights : Number(highlights) || 0;
  return {
    id: String(s?.id ?? idx),
    arenaName: s?.turf?.name ?? s?.recording_name ?? s?.name ?? 'Session',
    location: s?.turf?.city ?? s?.turf?.address_line ?? '',
    timeLabel,
    thumbTime,
    score,
  };
}

export default function FieldflixHomeScreen() {
  const router = useRouter();
  const [sport, setSport] = useState<'pickleball' | 'padel' | 'cricket'>('pickleball');
  const [turfs, setTurfs] = useState<TurfRow[]>([]);
  const [sessions, setSessions] = useState<unknown[]>([]);
  const [notifCount, setNotifCount] = useState(0);

  const load = useCallback(async () => {
    try {
      const [turfRes, recRes, n] = await Promise.all([
        getTurfsPage(1, 24),
        getMyRecordings(),
        getNotificationCount(),
      ]);
      const items = Array.isArray(turfRes)
        ? turfRes
        : turfRes?.items && Array.isArray(turfRes.items)
          ? turfRes.items
          : [];
      setTurfs(items as TurfRow[]);
      setSessions(Array.isArray(recRes) ? recRes.slice(0, 6) : []);
      setNotifCount(typeof n === 'number' ? n : 0);
    } catch {
      setTurfs([]);
      setSessions([]);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const arenaRows: ArenaRow[] = useMemo(() => {
    if (turfs.length > 0) return turfs.map(mapTurfToArena);
    return WEB_ARENA_CARDS.map((a) => ({ ...a }));
  }, [turfs]);

  const recentRows: RecentRow[] = useMemo(() => {
    if (sessions.length > 0) return sessions.map(mapRecordingToRecent);
    return WEB_RECENT_SESSIONS.map((r) => ({ ...r }));
  }, [sessions]);

  return (
    <WebShell backgroundColor={WEB.homeBg}>
      <View className="flex-1">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 200 }}
          showsVerticalScrollIndicator={false}
        >
          <View
            className="flex-row items-center justify-between gap-3 border-b px-5 pb-6 pt-6"
            style={{ borderBottomColor: WEB.headerBorder }}
          >
            <View className="min-w-0 flex-1 flex-row items-center gap-4">
              <View className="h-12 w-12 items-center justify-center">
                <Image source={LOGO} style={{ width: 40, height: 40 }} />
              </View>
              <View className="min-w-0 flex-1">
                <Text style={{ fontFamily: FF.medium, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                  Your Location
                </Text>
                <Text
                  style={{ fontFamily: FF.bold, fontSize: 18, color: WEB.white }}
                  numberOfLines={1}
                >
                  Mumbai, India
                </Text>
              </View>
            </View>
            <View className="flex-row items-center gap-4">
              <Pressable
                onPress={() => router.push(Paths.notifications)}
                className="relative h-9 w-9 items-center justify-center rounded-xl"
              >
                <Image source={NOTIF} style={{ width: 24, height: 24 }} />
                {notifCount > 0 ? (
                  <View className="absolute -right-0.5 -top-0.5 min-w-[16px] rounded-full bg-[#22C55E] px-1">
                    <Text className="text-center text-[10px] font-bold text-black">
                      {notifCount > 9 ? '9+' : notifCount}
                    </Text>
                  </View>
                ) : null}
              </Pressable>
              <Pressable
                onPress={() => router.push(Paths.profile)}
                className="h-9 w-9 items-center justify-center rounded-xl"
              >
                <Image source={PROFILE} style={{ width: 24, height: 24 }} />
              </Pressable>
            </View>
          </View>

          <View className="px-5 pt-12">
            <View
              className="relative min-h-[320px] overflow-hidden rounded-[20px]"
              style={styles.heroShadow}
            >
              <ExpoImage
                source={BG.homeHero}
                style={StyleSheet.absoluteFillObject}
                contentFit="cover"
                contentPosition={{ top: '22%', left: '50%' }}
              />
              <LinearGradient
                colors={['rgba(0,0,0,0.5)', 'rgba(0,0,0,0.35)', 'rgba(0,0,0,0.92)']}
                locations={[0, 0.45, 1]}
                style={heroGradientOverlay}
              />
              <View className="absolute left-0 right-0 top-10 z-10 px-5 pl-9">
                <Text className="text-[18px] font-bold leading-snug text-white">Elevate Your</Text>
                <Text
                  className="mt-2 text-[32px] font-extrabold leading-[1.12] tracking-tight"
                  style={styles.gameTodayText}
                >
                  Game Today
                </Text>
                <Text className="mt-4 max-w-[290px] text-[14px] leading-[1.5] text-white">
                  Capture your best moments and track your improvement over time
                </Text>
              </View>
              <View className="absolute bottom-[55px] left-0 right-0 z-20 items-center px-3">
                <Pressable
                  onPress={() => router.push(Paths.scan)}
                  className="w-full max-w-[340px] flex-row items-center gap-2 rounded-full bg-white py-4 pl-3 pr-3"
                  style={styles.ctaShadow}
                >
                  <Image source={CAM_BTN} style={{ width: 44, height: 44, marginLeft: 8 }} />
                  <View className="min-w-0 flex-1">
                    <Text className="text-[15px] font-bold leading-tight text-neutral-900">Start Recording</Text>
                    <Text className="mt-0.5 text-[12px] leading-snug text-neutral-500">
                      Tap to capture your game
                    </Text>
                  </View>
                  <View className="mr-1 h-11 w-11 items-center justify-center rounded-full bg-neutral-100">
                    <Text className="text-neutral-700">›</Text>
                  </View>
                </Pressable>
              </View>
            </View>
          </View>

          <View className="mt-4 flex-col gap-7 px-5 pb-8">
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-4">
              <SportCard
                label="Pickleball"
                selected={sport === 'pickleball'}
                onPress={() => setSport('pickleball')}
                icon={<Image source={PICKLE} style={{ width: 52, height: 52 }} />}
              />
              <SportCard
                label="Padel"
                selected={sport === 'padel'}
                onPress={() => setSport('padel')}
                icon={<Image source={PADEL} style={{ width: 52, height: 52 }} />}
              />
              <SportCard
                label="Cricket"
                selected={sport === 'cricket'}
                onPress={() => setSport('cricket')}
                comingSoon
                icon={<Image source={COMING} style={{ width: 80, height: 72 }} />}
              />
            </ScrollView>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-4">
              {arenaRows.map((arena) => (
                <View
                  key={arena.id}
                  className="w-[280px] shrink-0 overflow-hidden rounded-[20px] border border-white/10 bg-[#0B1019]"
                  style={styles.arenaCardShadow}
                >
                  <Image source={BG.arena} style={{ width: '100%', height: 140 }} resizeMode="cover" />
                  <View className="w-full space-y-2" style={{ paddingHorizontal: 22, paddingTop: 16, paddingBottom: 22 }}>
                    <Text className="text-[16px] font-bold leading-snug text-white">{arena.name}</Text>
                    <View className="flex-row items-center gap-1.5">
                      <MaterialCommunityIcons name="map-marker" size={14} color="#94a3b8" />
                      <Text className="text-[12px] text-slate-400">{arena.location}</Text>
                    </View>
                    <Text className="text-[12px] text-slate-500">{arena.status}</Text>
                    <View className="flex-row flex-wrap items-center gap-x-2">
                      <View className="flex-row items-center gap-0.5">
                        <MaterialCommunityIcons name="star" size={12} color="#fbbf24" />
                        <Text className="text-[11px] text-slate-500">{arena.rating}</Text>
                      </View>
                      <Text className="text-[11px] text-slate-600">•</Text>
                      <Text className="text-[11px] text-slate-500">{arena.distanceKm} km</Text>
                      <Text className="text-[11px] text-slate-600">•</Text>
                      <Text className="text-[11px] text-slate-500">₹{arena.pricePerHr}/hr</Text>
                    </View>
                  </View>
                </View>
              ))}
            </ScrollView>

            <View>
              <View className="mb-5 flex-row items-center justify-between gap-3">
                <View className="min-w-0 flex-row items-center gap-2">
                  <Image source={RECENT_SESSION_ICON} style={{ width: 28, height: 28 }} />
                  <Text style={{ fontFamily: FF.semiBold, fontSize: 17 }} className="tracking-tight text-white">
                    Recent Sessions
                  </Text>
                </View>
                <Pressable onPress={() => router.push(Paths.sessions)}>
                  <Text style={{ fontFamily: FF.medium, fontSize: 13 }} className="text-[#22C55E]">
                    View all &gt;
                  </Text>
                </Pressable>
              </View>
              <View className="flex-col gap-4">
                {recentRows.map((session) => (
                  <View
                    key={session.id}
                    className="flex-row gap-3 rounded-2xl border border-white/[0.08] bg-[#0c1218] p-3"
                  >
                    <View className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-black/40">
                      <ExpoImage
                        source={BG.homeHero}
                        style={StyleSheet.absoluteFillObject}
                        contentFit="cover"
                        contentPosition="center"
                      />
                      <View
                        style={{
                          position: 'absolute',
                          bottom: 4,
                          left: 4,
                          borderRadius: 4,
                          backgroundColor: 'rgba(0,0,0,0.75)',
                          paddingHorizontal: 6,
                          paddingVertical: 2,
                        }}
                      >
                        <Text
                          style={{ fontFamily: FF.semiBold, fontSize: 10, color: '#fff' }}
                          className="tabular-nums"
                        >
                          {session.thumbTime}
                        </Text>
                      </View>
                    </View>
                    <View className="min-w-0 flex-1 justify-center py-0.5">
                      <Text style={{ fontFamily: FF.bold, fontSize: 14 }} className="leading-tight text-white">
                        {session.arenaName}
                      </Text>
                      <View className="mt-1 flex-row items-center gap-1">
                        <MaterialCommunityIcons name="map-marker" size={14} color="#22C55E" />
                        <Text
                          style={{ fontFamily: FF.regular, fontSize: 12 }}
                          className="text-white/55"
                          numberOfLines={1}
                        >
                          {session.location}
                        </Text>
                      </View>
                      <View className="mt-0.5 flex-row items-center gap-1">
                        <MaterialCommunityIcons name="clock-outline" size={14} color="#22C55E" />
                        <Text style={{ fontFamily: FF.regular, fontSize: 12 }} className="text-white/45">
                          {session.timeLabel}
                        </Text>
                      </View>
                    </View>
                    <View className="shrink-0 justify-center">
                      <View
                        className="flex-row items-center gap-1 rounded-lg px-2 py-1.5"
                        style={{
                          borderWidth: 1,
                          borderColor: 'rgba(22,101,52,0.5)',
                          backgroundColor: 'rgba(20,83,45,0.7)',
                        }}
                      >
                        <MaterialCommunityIcons name="trophy" size={16} color="#22C55E" />
                        <Text style={{ fontFamily: FF.bold, fontSize: 15, color: '#22C55E' }} className="tabular-nums">
                          {session.score}
                        </Text>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            </View>

            <Image
              source={AUTO_H}
              className="w-full rounded-[22px] border border-white/10"
              style={{ height: 120 }}
              resizeMode="cover"
            />
          </View>
        </ScrollView>
        <FieldflixBottomNav active="home" />
      </View>
    </WebShell>
  );
}

const styles = StyleSheet.create({
  heroShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 12,
  },
  ctaShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 8,
  },
  arenaCardShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  gameTodayText: {
    color: '#86efac',
  },
});

function SportCard({
  label,
  selected,
  onPress,
  icon,
  comingSoon,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
  icon: ReactNode;
  comingSoon?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="mr-3 h-[128px] w-[128px] overflow-hidden rounded-[20px] border border-white/10"
      style={{
        backgroundColor: selected && !comingSoon ? '#0a1510' : 'rgba(255,255,255,0.06)',
        shadowColor: selected && !comingSoon ? '#22c55e' : 'transparent',
        shadowOpacity: 0.45,
        shadowRadius: 12,
      }}
    >
      <View className="flex-1 items-center justify-center pt-2">{icon}</View>
      <View className="flex-row items-center justify-center gap-1 pb-2">
        <Text className="text-[13px] font-semibold text-white">{label}</Text>
        <Image source={ACTIVITY} style={{ width: 14, height: 14 }} />
      </View>
    </Pressable>
  );
}
