import { Paths } from '@/data/paths';
import { FF } from '@/screens/fieldflix/fonts';
import { useShellWidth, WebShell } from '@/screens/fieldflix/WebShell';
import { BG } from '@/screens/fieldflix/bundledBackgrounds';
import { WEB } from '@/screens/fieldflix/webDesign';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, ImageBackground, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const WORD_LOGO = require('@/assets/fieldflix-web/fieldflix_word_logo.jpeg');

const ACCENT = '#39d353';
const ACCENT_SOFT = '#22c55e';

/** Mirrors `web/src/screens/AccountTypeScreen.tsx`. */
export default function FieldflixAccountTypeScreen() {
  const router = useRouter();
  const shellW = useShellWidth();
  const [selected, setSelected] = useState<'public' | 'private'>('public');
  const colMax = Math.min(420, shellW - 40);

  return (
    <WebShell backgroundColor="transparent">
      <View style={styles.root}>
        <ImageBackground source={BG.accountType} style={StyleSheet.absoluteFill} resizeMode="cover">
          <LinearGradient
            colors={['rgba(10,22,40,0.72)', 'rgba(15,23,42,0.55)', 'rgba(2,6,23,0.75)', 'rgba(0,0,0,0.92)']}
            style={StyleSheet.absoluteFill}
          />
          <LinearGradient
            colors={['rgba(0,8,24,0.55)', 'rgba(0,0,0,0.2)', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.88)']}
            locations={[0, 0.38, 0.62, 1]}
            style={StyleSheet.absoluteFill}
          />
          <LinearGradient
            colors={['rgba(57,211,83,0.14)', 'transparent']}
            start={{ x: 0.5, y: 0.22 }}
            end={{ x: 0.5, y: 0.8 }}
            style={[StyleSheet.absoluteFill, { opacity: 0.8 }]}
          />
        </ImageBackground>

        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.column, { maxWidth: colMax }]}>
            <Image source={WORD_LOGO} style={styles.logo} resizeMode="contain" />

            <View style={styles.titleBlock}>
              <Text style={styles.title}>Choose your account type</Text>
              <Text style={styles.subtitle}>Select your preference</Text>
            </View>

            <View style={styles.row}>
              <AccountCard variant="public" selected={selected === 'public'} onPress={() => setSelected('public')} />
              <AccountCard variant="private" selected={selected === 'private'} onPress={() => setSelected('private')} />
            </View>

            <View style={styles.ctaBlock}>
              <Pressable
                onPress={() => router.replace(Paths.home)}
                style={({ pressed }) => [styles.continueBtn, pressed && { transform: [{ scale: 0.98 }] }]}
              >
                <Text style={styles.continueText}>Continue</Text>
              </Pressable>
              <Text style={styles.hint}>You can change this later in settings</Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </WebShell>
  );
}

function AccountCard({
  variant,
  selected,
  onPress,
}: {
  variant: 'public' | 'private';
  selected: boolean;
  onPress: () => void;
}) {
  const isPublic = variant === 'public';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          borderWidth: selected ? 2 : 1,
          borderColor: selected ? ACCENT : 'rgba(255,255,255,0.2)',
          backgroundColor: selected ? 'rgba(12, 32, 20, 0.58)' : 'rgba(12, 14, 18, 0.58)',
          shadowColor: selected ? ACCENT : 'transparent',
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: selected ? 0.55 : 0,
          shadowRadius: selected ? 28 : 0,
          elevation: selected ? 6 : 0,
        },
        pressed && { transform: [{ scale: 0.98 }] },
      ]}
    >
      {selected ? (
        <View style={styles.checkWrap}>
          <Svg width={11} height={11} viewBox="0 0 24 24" fill="none">
            <Path
              d="M5 13l4 4L19 7"
              stroke="#fff"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </View>
      ) : null}

      <View style={styles.cardInner}>
        <View style={styles.cardIconCol}>
          <View style={styles.iconCircle}>
            {isPublic ? (
              <Svg width={42} height={42} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  stroke={ACCENT}
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            ) : (
              <Svg width={42} height={42} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  stroke="#9ca3af"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            )}
          </View>

          <Text style={styles.cardLabel}>{isPublic ? 'Public Account' : 'Private Account'}</Text>

          <Text style={styles.cardBody}>
            {isPublic
              ? 'Anyone can view your highlights and profile'
              : 'This content can be accessed by you and all shared members'}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
  column: {
    width: '100%',
    alignSelf: 'center',
    gap: 32,
  },
  logo: {
    height: 56,
    width: '100%',
    maxHeight: 60,
  },
  titleBlock: {
    alignItems: 'center',
  },
  title: {
    fontFamily: FF.bold,
    fontSize: 26,
    lineHeight: 34,
    color: WEB.white,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  subtitle: {
    marginTop: 8,
    fontFamily: FF.regular,
    fontSize: 14,
    color: '#e5e5e5',
    textAlign: 'center',
  },
  row: {
    flexDirection: 'row',
    gap: 16,
    width: '100%',
  },
  card: {
    flex: 1,
    minHeight: WEB.accountCardH,
    height: WEB.accountCardH,
    borderRadius: WEB.accountCardRadius,
    overflow: 'hidden',
  },
  checkWrap: {
    position: 'absolute',
    right: 12,
    top: 12,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    shadowColor: ACCENT,
    shadowOpacity: 1,
    shadowRadius: 12,
    ...(Platform.OS === 'android' ? { elevation: 4 } : {}),
  },
  cardInner: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 24,
    justifyContent: 'center',
  },
  cardIconCol: {
    alignItems: 'center',
    gap: 12,
    maxWidth: 148,
    alignSelf: 'center',
  },
  iconCircle: {
    height: 42,
    width: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardLabel: {
    fontFamily: FF.bold,
    fontSize: 14,
    color: WEB.white,
    textAlign: 'center',
  },
  cardBody: {
    width: '100%',
    fontFamily: FF.regular,
    fontSize: 11,
    lineHeight: 16,
    color: '#c8c8c8',
    textAlign: 'center',
  },
  ctaBlock: {
    gap: 8,
    width: '100%',
  },
  continueBtn: {
    height: WEB.continueH,
    borderRadius: WEB.pillRadius,
    backgroundColor: ACCENT_SOFT,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: ACCENT_SOFT,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 8,
  },
  continueText: {
    fontFamily: FF.bold,
    fontSize: 16,
    color: WEB.white,
  },
  hint: {
    textAlign: 'center',
    fontFamily: FF.regular,
    fontSize: 12,
    lineHeight: 18,
    color: 'rgba(255,255,255,0.9)',
  },
});
