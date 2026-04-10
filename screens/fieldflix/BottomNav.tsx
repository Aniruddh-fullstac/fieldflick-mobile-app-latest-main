import { Paths } from '@/data/paths';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

const QR = require('@/assets/fieldflix-web/qr.png');
const FLICK = require('@/assets/fieldflix-web/Flickshorts.png');
const REC = require('@/assets/fieldflix-web/Recordings.png');

const ACCENT = '#22C55E';

type Tab = 'home' | 'sessions' | 'flix' | 'recordings';

export function FieldflixBottomNav({
  active,
  centerAction = 'scan',
}: {
  active: Tab;
  centerAction?: 'scan';
}) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const padBottom = Math.max(16, insets.bottom);

  return (
    <View
      className="absolute bottom-0 left-0 right-0 z-30 rounded-t-[24px] border border-white/10 border-b-0 bg-[#0a1014]/95 pt-3"
      style={{ paddingBottom: padBottom }}
    >
      <View className="flex-row items-end px-1 pb-1">
        <View className="min-w-0 flex-1">
          <NavItem
            label="Home"
            active={active === 'home'}
            onPress={() => router.push(Paths.home)}
            icon={<HomeIcon active={active === 'home'} />}
          />
        </View>
        <View className="min-w-0 flex-1">
          <NavItem
            label="Sessions"
            active={active === 'sessions'}
            onPress={() => router.push(Paths.sessions)}
            icon={<SessionsIcon />}
          />
        </View>
        <View className="min-w-0 flex-1 items-center pb-0.5">
          <Pressable
            onPress={() => centerAction === 'scan' && router.push(Paths.scan)}
            className="-mt-5 h-[60px] w-[60px] items-center justify-center rounded-full"
            style={{ backgroundColor: ACCENT, elevation: 8 }}
          >
            <Image source={QR} style={{ width: 32, height: 32 }} contentFit="contain" />
          </Pressable>
        </View>
        <View className="min-w-0 flex-1">
          <NavItem
            label="FlickShorts"
            small
            active={active === 'flix'}
            onPress={() => router.push(Paths.flixshorts)}
            icon={<Image source={FLICK} style={{ width: 28, height: 28 }} contentFit="contain" />}
          />
        </View>
        <View className="min-w-0 flex-1">
          <NavItem
            label="Recordings"
            active={active === 'recordings'}
            onPress={() => router.push(Paths.recordings)}
            icon={<Image source={REC} style={{ width: 28, height: 28 }} contentFit="contain" />}
          />
        </View>
      </View>
    </View>
  );
}

function NavItem({
  label,
  icon,
  active,
  small,
  onPress,
}: {
  label: string;
  icon: ReactNode;
  active?: boolean;
  small?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className="max-w-[76px] flex-1 flex-col items-center gap-1 pb-1 pt-1"
    >
      <View
        className={`h-11 w-11 items-center justify-center rounded-full ${active ? 'bg-[#14532d]/95' : ''}`}
      >
        {icon}
      </View>
      <Text
        className={`text-center ${small ? 'text-[9px]' : 'text-[11px]'} font-medium ${active ? 'text-white' : 'text-white/50'}`}
        numberOfLines={2}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function HomeIcon({ active }: { active?: boolean }) {
  const c = active ? ACCENT : 'rgba(255,255,255,0.65)';
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill={c}>
      <Path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8h5z" />
    </Svg>
  );
}

function SessionsIcon() {
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth={1.75}>
      <Path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
      />
    </Svg>
  );
}
