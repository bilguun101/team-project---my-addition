import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  Switch,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

type SettingItemProps = {
  icon: string;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  isDestructive?: boolean;
};

function SettingItem({
  icon,
  title,
  subtitle,
  onPress,
  rightElement,
  isDestructive,
}: SettingItemProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.settingItem,
        pressed && onPress && styles.settingItemPressed,
      ]}
      onPress={onPress}
      disabled={!onPress && !rightElement}
    >
      <View style={styles.settingLeft}>
        <View
          style={[
            styles.settingIconContainer,
            isDestructive && styles.settingIconDestructive,
          ]}
        >
          <Text style={styles.settingIcon}>{icon}</Text>
        </View>
        <View style={styles.settingTextContainer}>
          <Text
            style={[
              styles.settingTitle,
              isDestructive && styles.settingTitleDestructive,
            ]}
          >
            {title}
          </Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {rightElement ||
        (onPress && <Text style={styles.settingChevron}>›</Text>)}
    </Pressable>
  );
}

function SettingSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [soundEffects, setSoundEffects] = useState(true);
  const [haptics, setHaptics] = useState(true);

  const handleClearData = () => {
    Alert.alert(
      "Өгөгдөл устгах",
      "Бүх deck болон card-ууд устах болно. Үргэлжлүүлэх үү?",
      [
        { text: "Болих", style: "cancel" },
        { text: "Устгах", style: "destructive", onPress: () => {} },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={["#0a0a0f", "#12121a", "#0a0a0f"]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />

      <View style={styles.orbContainer}>
        <LinearGradient
          colors={["rgba(102, 126, 234, 0.12)", "transparent"]}
          style={[styles.orb, styles.orbTopRight]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </View>

      <SafeAreaView style={styles.screen} edges={["top"]}>
        <View style={styles.header}>
          <Text style={styles.title}>Quiz</Text>
          <Text style={styles.subtitle}>Апп-ын тохиргоо болон мэдээлэл</Text>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Profile Card */}
          <Pressable
            style={({ pressed }) => [
              styles.profileCard,
              pressed && styles.profileCardPressed,
            ]}
          >
            <LinearGradient
              colors={["rgba(102, 126, 234, 0.15)", "rgba(79, 172, 254, 0.08)"]}
              style={styles.profileGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <LinearGradient
                colors={["#667eea", "#4facfe"]}
                style={styles.profileAvatar}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.profileAvatarText}>W</Text>
              </LinearGradient>

              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>WordGym хэрэглэгч</Text>
                <View style={styles.profileStats}>
                  <View style={styles.profileStat}>
                    <Text style={styles.profileStatValue}>0</Text>
                    <Text style={styles.profileStatLabel}>өдөр</Text>
                  </View>
                  <View style={styles.profileStatDivider} />
                  <View style={styles.profileStat}>
                    <Text style={styles.profileStatValue}>0</Text>
                    <Text style={styles.profileStatLabel}>card</Text>
                  </View>
                </View>
              </View>

              <Text style={styles.profileChevron}>›</Text>
            </LinearGradient>
          </Pressable>

          {/* Study Settings */}
          <SettingSection title="Суралцах">
            <SettingItem
              icon="🎯"
              title="Өдрийн зорилго"
              subtitle="10 card / өдөрт"
              onPress={() => {}}
            />
            <Divider />
            <SettingItem
              icon="🔄"
              title="Давтах хуваарь"
              subtitle="Spaced repetition"
              onPress={() => {}}
            />
            <Divider />
            <SettingItem
              icon="⏱️"
              title="Сессийн хугацаа"
              subtitle="Хязгааргүй"
              onPress={() => {}}
            />
          </SettingSection>

          {/* Notifications */}
          <SettingSection title="Мэдэгдэл">
            <SettingItem
              icon="🔔"
              title="Push мэдэгдэл"
              subtitle="Сануулга хүлээн авах"
              rightElement={
                <Switch
                  value={notifications}
                  onValueChange={setNotifications}
                  trackColor={{ false: "#2a2a35", true: "#667eea" }}
                  thumbColor="#ffffff"
                />
              }
            />
            <Divider />
            <SettingItem
              icon="⏰"
              title="Өдрийн сануулга"
              subtitle="20:00 цагт"
              rightElement={
                <Switch
                  value={dailyReminder}
                  onValueChange={setDailyReminder}
                  trackColor={{ false: "#2a2a35", true: "#667eea" }}
                  thumbColor="#ffffff"
                />
              }
            />
          </SettingSection>

          {/* Appearance & Sound */}
          <SettingSection title="Дүрслэл & Дуу">
            <SettingItem
              icon="🎨"
              title="Загвар"
              subtitle="Харанхуй"
              onPress={() => {}}
            />
            <Divider />
            <SettingItem
              icon="🔊"
              title="Дуут эффект"
              rightElement={
                <Switch
                  value={soundEffects}
                  onValueChange={setSoundEffects}
                  trackColor={{ false: "#2a2a35", true: "#667eea" }}
                  thumbColor="#ffffff"
                />
              }
            />
            <Divider />
            <SettingItem
              icon="📳"
              title="Чичиргээ"
              rightElement={
                <Switch
                  value={haptics}
                  onValueChange={setHaptics}
                  trackColor={{ false: "#2a2a35", true: "#667eea" }}
                  thumbColor="#ffffff"
                />
              }
            />
            <Divider />
            <SettingItem
              icon="🌐"
              title="Хэл"
              subtitle="Монгол"
              onPress={() => {}}
            />
          </SettingSection>

          {/* Data */}
          <SettingSection title="Өгөгдөл">
            <SettingItem
              icon="📤"
              title="Экспорт"
              subtitle="Deck-үүдээ хадгалах"
              onPress={() => {}}
            />
            <Divider />
            <SettingItem
              icon="📥"
              title="Импорт"
              subtitle="Deck оруулах"
              onPress={() => {}}
            />
            <Divider />
            <SettingItem
              icon="🗑️"
              title="Бүх өгөгдлийг устгах"
              onPress={handleClearData}
              isDestructive
            />
          </SettingSection>

          {/* About */}
          <SettingSection title="Тухай">
            <SettingItem icon="ℹ️" title="Хувилбар" subtitle="1.0.0" />
            <Divider />
            <SettingItem icon="⭐" title="Үнэлгээ өгөх" onPress={() => {}} />
            <Divider />
            <SettingItem
              icon="💬"
              title="Санал хүсэлт илгээх"
              onPress={() => {}}
            />
            <Divider />
            <SettingItem
              icon="📄"
              title="Нууцлалын бодлого"
              onPress={() => {}}
            />
            <Divider />
            <SettingItem
              icon="📋"
              title="Үйлчилгээний нөхцөл"
              onPress={() => {}}
            />
          </SettingSection>

          {/* Footer */}
          <View style={styles.footer}>
            <LinearGradient
              colors={["#667eea", "#4facfe"]}
              style={styles.footerLogo}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.footerLogoText}>W</Text>
            </LinearGradient>
            <Text style={styles.footerAppName}>WordGym</Text>
            <Text style={styles.footerTagline}>
              Үг цээжлэх хамгийн хялбар арга
            </Text>
            <Text style={styles.footerCopyright}>Made with ❤️ in Mongolia</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0f",
  },
  orbContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
  orb: {
    position: "absolute",
    width: 400,
    height: 400,
    borderRadius: 200,
  },
  orbTopRight: {
    top: -150,
    right: -150,
  },
  screen: {
    flex: 1,
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.06)",
  },
  title: {
    color: "#f5f5f7",
    fontSize: 32,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  subtitle: {
    color: "#6b6b78",
    fontSize: 14,
    fontWeight: "500",
    marginTop: 4,
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 40,
  },

  profileCard: {
    marginBottom: 28,
    borderRadius: 20,
    overflow: "hidden",
  },
  profileCardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  profileGradient: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderWidth: 1,
    borderColor: "rgba(102, 126, 234, 0.25)",
    borderRadius: 20,
  },
  profileAvatar: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  profileAvatarText: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "800",
  },
  profileInfo: {
    flex: 1,
    marginLeft: 14,
  },
  profileName: {
    color: "#f5f5f7",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  profileStats: {
    flexDirection: "row",
    alignItems: "center",
  },
  profileStat: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 4,
  },
  profileStatValue: {
    color: "#8b9eff",
    fontSize: 16,
    fontWeight: "700",
  },
  profileStatLabel: {
    color: "#6b6b78",
    fontSize: 13,
  },
  profileStatDivider: {
    width: 1,
    height: 14,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginHorizontal: 12,
  },
  profileChevron: {
    color: "#8b9eff",
    fontSize: 26,
    fontWeight: "300",
  },

  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    color: "#6b6b78",
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 10,
    marginLeft: 4,
  },
  sectionCard: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
    overflow: "hidden",
  },

  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  settingItemPressed: {
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  settingIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.05)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  settingIconDestructive: {
    backgroundColor: "rgba(239, 68, 68, 0.12)",
  },
  settingIcon: {
    fontSize: 18,
  },
  settingTextContainer: {
    flex: 1,
  },
  settingTitle: {
    color: "#f5f5f7",
    fontSize: 16,
    fontWeight: "500",
  },
  settingTitleDestructive: {
    color: "#ef4444",
  },
  settingSubtitle: {
    color: "#6b6b78",
    fontSize: 13,
    marginTop: 2,
  },
  settingChevron: {
    color: "#505060",
    fontSize: 24,
    fontWeight: "300",
  },

  divider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.05)",
    marginLeft: 68,
  },

  footer: {
    alignItems: "center",
    paddingTop: 32,
    paddingBottom: 16,
    gap: 8,
  },
  footerLogo: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  footerLogoText: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "800",
  },
  footerAppName: {
    color: "#f5f5f7",
    fontSize: 18,
    fontWeight: "700",
  },
  footerTagline: {
    color: "#6b6b78",
    fontSize: 13,
  },
  footerCopyright: {
    color: "#404050",
    fontSize: 12,
    marginTop: 8,
  },
});
