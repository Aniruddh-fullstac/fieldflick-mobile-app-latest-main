import { FF } from '@/screens/fieldflix/fonts';
import { WebShell } from '@/screens/fieldflix/WebShell';
import { WEB } from '@/screens/fieldflix/webDesign';
import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

const WEB_MAX = 402;

function Shell({ title, children }: { title: string; children?: ReactNode }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const pt = Math.max(12, insets.top);

  return (
    <WebShell backgroundColor={WEB.profileBg}>
      <View style={styles.flex}>
        <View style={[styles.header, { paddingTop: pt }]}>
          <Pressable
            accessibilityLabel="Go back"
            onPress={() => router.back()}
            style={styles.backBtn}
          >
            <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
              <Path
                d="M15 19l-7-7 7-7"
                stroke="#fff"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </Pressable>
          <Text style={styles.headerTitle}>{title}</Text>
        </View>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[styles.scrollInner, { paddingBottom: 32 + insets.bottom }]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </View>
    </WebShell>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 16,
    paddingBottom: 16,
    maxWidth: WEB_MAX,
    alignSelf: 'center',
    width: '100%',
  },
  backBtn: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  headerTitle: {
    fontFamily: FF.bold,
    fontSize: 20,
    letterSpacing: -0.3,
    color: WEB.white,
  },
  scroll: { flex: 1 },
  scrollInner: {
    paddingHorizontal: 20,
    paddingTop: 20,
    maxWidth: WEB_MAX,
    alignSelf: 'center',
    width: '100%',
  },
  body: {
    fontFamily: FF.regular,
    fontSize: 15,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.8)',
  },
  muted: {
    fontFamily: FF.regular,
    fontSize: 15,
    lineHeight: 22,
    color: 'rgba(255,255,255,0.65)',
  },
  center: { textAlign: 'center' },
  cta: {
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: WEB.pillRadius,
    backgroundColor: WEB.green,
  },
  ctaText: {
    fontFamily: FF.bold,
    fontSize: 16,
    color: '#fff',
  },
});

export function ProfileNotificationSettingsScreen() {
  return (
    <Shell title="Notifications">
      <Text style={styles.muted}>Toggle preferences will sync when user settings API is deployed.</Text>
    </Shell>
  );
}

export function ProfileAppSettingsScreen() {
  return (
    <Shell title="App settings">
      <Text style={styles.muted}>Server-side app settings coming soon.</Text>
    </Shell>
  );
}

export function ProfilePrivacyScreen() {
  return (
    <Shell title="Privacy">
      <Text style={styles.body}>
        We respect your privacy. Detailed policy URL can be added here.
      </Text>
    </Shell>
  );
}

export function ProfilePremiumScreen() {
  return (
    <Shell title="Premium">
      <Text style={[styles.muted, styles.center]}>Premium checkout is UI-only for v1 (no charge).</Text>
      <Pressable style={styles.cta} onPress={() => {}}>
        <Text style={styles.ctaText}>Coming soon</Text>
      </Pressable>
    </Shell>
  );
}

export function ProfilePaymentHistoryScreen() {
  return (
    <Shell title="Payment history">
      <Text style={[styles.muted, styles.center]}>No transactions yet.</Text>
    </Shell>
  );
}

export function ProfileRateUsScreen() {
  return (
    <Shell title="Rate us">
      <Text style={styles.body}>Thanks for using FieldFlix!</Text>
    </Shell>
  );
}

export function ProfileContactUsScreen() {
  return (
    <Shell title="Contact us">
      <Text style={styles.muted}>Support form / analytics hook can be wired here.</Text>
    </Shell>
  );
}
