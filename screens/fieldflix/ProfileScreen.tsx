import { Paths } from '@/data/paths';
import { FF } from '@/screens/fieldflix/fonts';
import { WebShell } from '@/screens/fieldflix/WebShell';
import { WEB } from '@/screens/fieldflix/webDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as SecureStore from 'expo-secure-store';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

const PG = '#4ade80';
const PGF = '#14532d';
const MUTED = '#94a3b8';
const RED = '#ff5252';

/** Mirrors `web/src/screens/ProfileScreen.tsx` + `profileScreen.css`. */
export default function FieldflixProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const top = Math.max(14, insets.top);

  const logout = async () => {
    await SecureStore.deleteItemAsync('token');
    router.replace(Paths.login);
  };

  const onDelete = () => {
    Alert.alert('Delete account', 'This action cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => {} },
    ]);
  };

  return (
    <WebShell backgroundColor={WEB.profileBg}>
      <View style={styles.flex}>
        <View style={[styles.header, { paddingTop: top }]}>
          <Pressable
            accessibilityLabel="Back to home"
            onPress={() => router.push(Paths.home)}
            style={styles.backFab}
          >
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
              <Path
                d="M15 19l-7-7 7-7"
                stroke="#fff"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </Pressable>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollInner}
          showsVerticalScrollIndicator={false}
        >
          <LinearGradient
            colors={['#111c27', '#0a1016', '#020617']}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={[styles.profileCard, { borderRadius: WEB.profileCardRadius }]}
          >
            <View style={styles.cardTop}>
              <View style={styles.avatarWrap}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>SS</Text>
                </View>
                <Pressable style={styles.camBtn} accessibilityLabel="Change profile photo">
                  <MaterialCommunityIcons name="camera" size={16} color="#000" />
                </Pressable>
              </View>
              <View style={styles.meta}>
                <Text style={styles.name}>Sanket Singh</Text>
                <Text style={styles.email} numberOfLines={1}>
                  SanketSingh98.5@gmail.com
                </Text>
                <View style={styles.pill}>
                  <Text style={styles.pillText}>Pro Player</Text>
                </View>
              </View>
            </View>

            <View style={styles.stats}>
              <View style={styles.stat}>
                <Text style={styles.statVal}>42</Text>
                <Text style={styles.statLbl}>Sessions</Text>
              </View>
              <View style={styles.stat}>
                <Text style={[styles.statVal, { color: PG }]}>87</Text>
                <Text style={styles.statLbl}>Flickshorts</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statVal}>12</Text>
                <Text style={styles.statLbl}>Shared</Text>
              </View>
            </View>
          </LinearGradient>

          <View style={styles.section}>
            <View style={styles.sectionHead}>
              <Text style={styles.sectionTitle}>Personal Details</Text>
              <Pressable>
                <Text style={styles.edit}>Edit</Text>
              </Pressable>
            </View>
            <DetailField label="Full Name" value="Sanket Singh" icon="account" />
            <DetailField label="Mobile Number" value="+91 7298367165" icon="phone" />
            <DetailField label="Email Address" value="SanketSingh98.5@gmail.com" icon="email" />

            <Text style={styles.aboutHead}>About Me</Text>
            <View style={styles.aboutBox}>
              {[
                'Playing Style: Fast, aggressive, tactical',
                'Achievements: League winner, MVP',
              ].map((line) => (
                <View key={line} style={styles.aboutLine}>
                  <View style={styles.bullet} />
                  <Text style={styles.aboutText}>{line}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHead}>
              <Text style={styles.sectionTitle}>Settings</Text>
            </View>
            <View style={styles.settingsGap}>
              <SettingsRow
                title="Notifications"
                subtitle="Manage your alerts"
                icon="bell-outline"
                onPress={() => router.push(Paths.profileNotificationSettings)}
              />
              <SettingsRow
                title="App Settings"
                subtitle="Control your data"
                icon="cog-outline"
                onPress={() => router.push(Paths.profileAppSettings)}
              />
              <SettingsRow
                title="Premium"
                subtitle="Upgrade your plan"
                icon="crown-outline"
                onPress={() => router.push(Paths.profilePremium)}
              />
              <SettingsRow
                title="Payment History"
                subtitle="View all transactions."
                icon="wallet-outline"
                onPress={() => router.push(Paths.profilePaymentHistory)}
              />
              <SettingsRow
                title="Privacy & Policy"
                subtitle="Safe, secure, and transparent"
                icon="shield-check-outline"
                onPress={() => router.push(Paths.profilePrivacy)}
              />
              <SettingsRow
                title="Rate Us"
                subtitle="Share your feedback"
                icon="star-outline"
                onPress={() => router.push(Paths.profileRateUs)}
              />
            </View>
          </View>

          <View style={styles.help}>
            <View style={styles.helpIcon}>
              <MaterialCommunityIcons name="help-circle-outline" size={18} color={PG} />
            </View>
            <Text style={styles.helpText}>Need help?</Text>
            <Pressable onPress={() => router.push(Paths.profileContactUs)}>
              <Text style={styles.helpLink}>Contact Us</Text>
            </Pressable>
          </View>

          <Pressable style={styles.logout} onPress={logout}>
            <MaterialCommunityIcons name="logout" size={20} color={RED} />
            <Text style={styles.logoutText}>Logout</Text>
          </Pressable>

          <Pressable style={styles.delete} onPress={onDelete}>
            <MaterialCommunityIcons name="delete-outline" size={18} color={RED} />
            <Text style={styles.deleteText}>Delete Account</Text>
          </Pressable>
        </ScrollView>
      </View>
    </WebShell>
  );
}

function DetailField({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.fieldRow}>
        <View style={styles.fieldIcon}>
          <MaterialCommunityIcons name={icon} size={18} color={PG} />
        </View>
        <Text style={styles.fieldValue}>{value}</Text>
      </View>
    </View>
  );
}

function SettingsRow({
  title,
  subtitle,
  icon,
  onPress,
}: {
  title: string;
  subtitle: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.setRow}>
      <View style={styles.setIcon}>
        <MaterialCommunityIcons name={icon} size={18} color={PG} />
      </View>
      <View style={styles.setText}>
        <Text style={styles.setTitle}>{title}</Text>
        <Text style={styles.setSub}>{subtitle}</Text>
      </View>
      <Text style={styles.chev}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.07)',
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  backFab: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: PGF,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontFamily: FF.bold,
    fontSize: 22,
    letterSpacing: -0.5,
    color: WEB.white,
    paddingHorizontal: 8,
  },
  headerSpacer: {
    width: 44,
  },
  scroll: { flex: 1 },
  scrollInner: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 56,
    maxWidth: 402,
    alignSelf: 'center',
    width: '100%',
  },
  profileCard: {
    borderRadius: WEB.profileCardRadius,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.35)',
    padding: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 40,
    elevation: 12,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  avatarWrap: { position: 'relative' },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: 'rgba(74, 222, 128, 0.6)',
    backgroundColor: PGF,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: FF.bold,
    fontSize: 22,
    color: WEB.white,
  },
  camBtn: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#020617',
    backgroundColor: PG,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: { flex: 1, alignItems: 'center' },
  name: {
    fontFamily: FF.bold,
    fontSize: 19,
    color: WEB.white,
    textAlign: 'center',
    width: '100%',
  },
  email: {
    marginTop: 6,
    fontFamily: FF.regular,
    fontSize: 13,
    color: MUTED,
    textAlign: 'center',
    width: '100%',
  },
  pill: {
    marginTop: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: PGF,
  },
  pillText: {
    fontFamily: FF.bold,
    fontSize: 10,
    letterSpacing: 1.5,
    color: PG,
    textTransform: 'uppercase',
  },
  stats: {
    marginTop: 28,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 24,
  },
  stat: { flex: 1, alignItems: 'center' },
  statVal: {
    fontFamily: FF.bold,
    fontSize: 22,
    fontVariant: ['tabular-nums'],
    color: WEB.white,
  },
  statLbl: {
    marginTop: 10,
    fontFamily: FF.semiBold,
    fontSize: 10,
    letterSpacing: 2,
    color: MUTED,
    textTransform: 'uppercase',
  },
  section: { marginTop: 48, width: '100%' },
  sectionHead: {
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontFamily: FF.bold,
    fontSize: 12,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: WEB.white,
  },
  edit: {
    fontFamily: FF.semiBold,
    fontSize: 13,
    color: PG,
  },
  field: { marginBottom: 28 },
  fieldLabel: {
    marginBottom: 10,
    fontFamily: FF.semiBold,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: MUTED,
  },
  fieldRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  fieldIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: PGF,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fieldValue: {
    flex: 1,
    fontFamily: FF.medium,
    fontSize: 15,
    color: WEB.white,
  },
  aboutHead: {
    marginBottom: 10,
    marginTop: 8,
    fontFamily: FF.semiBold,
    fontSize: 11,
    letterSpacing: 2,
    textTransform: 'uppercase',
    color: MUTED,
  },
  aboutBox: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.28)',
    backgroundColor: 'rgba(2, 6, 23, 0.6)',
    paddingVertical: 20,
    paddingHorizontal: 24,
  },
  aboutLine: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  bullet: {
    marginTop: 7,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: PG,
  },
  aboutText: {
    flex: 1,
    fontFamily: FF.regular,
    fontSize: 14,
    lineHeight: 23,
    color: WEB.white,
  },
  settingsGap: { gap: 14 },
  setRow: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    backgroundColor: 'rgba(12, 18, 24, 0.9)',
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  setIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: PGF,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setText: { flex: 1, minWidth: 0 },
  setTitle: {
    fontFamily: FF.semiBold,
    fontSize: 15,
    color: WEB.white,
  },
  setSub: {
    marginTop: 4,
    fontFamily: FF.regular,
    fontSize: 12,
    color: MUTED,
  },
  chev: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.25)',
  },
  help: {
    marginTop: 48,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  helpIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(74, 222, 128, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  helpText: {
    fontFamily: FF.regular,
    fontSize: 15,
    color: WEB.white,
  },
  helpLink: {
    fontFamily: FF.semiBold,
    fontSize: 15,
    color: PG,
  },
  logout: {
    marginTop: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(127, 29, 29, 0.5)',
    backgroundColor: 'rgba(80, 30, 30, 0.55)',
    paddingVertical: 18,
  },
  logoutText: {
    fontFamily: FF.bold,
    fontSize: 16,
    color: RED,
  },
  delete: {
    marginTop: 32,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
  },
  deleteText: {
    fontFamily: FF.medium,
    fontSize: 15,
    color: RED,
  },
});
