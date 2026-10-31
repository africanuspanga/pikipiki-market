import { useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Alert, BackHandler, Image, Keyboard, Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { WebView, type WebViewMessageEvent } from 'react-native-webview';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { storefrontBridge } from '../lib/bridge';
import { isExternalUrl, isStoreUrl, readLocation, safeFilename, sectionUrl, SITE_URL, type Locale, type Section } from '../lib/navigation';

const tabs: { key: Section; en: string; sw: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'home', en: 'Home', sw: 'Mwanzo', icon: 'home-outline' },
  { key: 'bikes', en: 'Bikes', sw: 'Pikipiki', icon: 'bicycle-outline' },
  { key: 'spares', en: 'Spares', sw: 'Vipuri', icon: 'construct-outline' },
  { key: 'admin', en: 'Admin', sw: 'Msimamizi', icon: 'shield-checkmark-outline' },
];

export default function Storefront() {
  const router = useRouter();
  const params = useLocalSearchParams<{ section?: string; language?: string; url?: string }>();
  const insets = useSafeAreaInsets();
  const web = useRef<WebView<object>>(null);
  const canGoBack = useRef(false);
  const currentUrl = useRef(SITE_URL);
  const section = tabs.find((tab) => tab.key === params.section)?.key;
  const sourceUrl = params.url && isStoreUrl(params.url) ? params.url : section ? sectionUrl(section, params.language === 'sw' ? 'sw' : 'en') : SITE_URL;
  const source = useMemo(() => ({ uri: sourceUrl }), [sourceUrl]);
  const [locale, setLocale] = useState<Locale>('en');
  const [active, setActive] = useState<Section>('home');
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [saving, setSaving] = useState(false);
  const label = (en: string, sw: string) => locale === 'sw' ? sw : en;

  useEffect(() => {
    const back = BackHandler.addEventListener('hardwareBackPress', () => {
      if (canGoBack.current) { web.current?.goBack(); return true; }
      return false;
    });
    const show = Keyboard.addListener('keyboardDidShow', () => setKeyboard(true));
    const hide = Keyboard.addListener('keyboardDidHide', () => setKeyboard(false));
    return () => { back.remove(); show.remove(); hide.remove(); };
  }, []);

  function locationChanged(url: string) {
    const location = readLocation(url);
    if (!location) return;
    currentUrl.current = url;
    setActive(location.section);
    if (location.locale) setLocale(location.locale);
  }

  function navigateTo(section: Section) {
    Keyboard.dismiss();
    setError(false);
    const target = sectionUrl(section, locale);
    // The WebView source may still be the catalog while a product detail is open.
    if (sourceUrl === target) web.current?.injectJavaScript(`window.location.assign(${JSON.stringify(target)}); true;`);
    router.replace({ pathname: '/', params: { section, language: locale } });
  }

  async function openExternal(url: string) {
    if (!isExternalUrl(url)) return;
    try { await Linking.openURL(url); }
    catch { Alert.alert(label('Could not open link', 'Kiungo hakikufunguka'), label('Please check that the required app is installed.', 'Hakikisha programu inayohitajika imewekwa.')); }
  }

  async function onMessage(event: WebViewMessageEvent) {
    // A message from an embedded video or another origin must never access local files.
    if (!isStoreUrl(event.nativeEvent.url)) return;
    try {
      const message = JSON.parse(event.nativeEvent.data);
      if (message.type === 'location' && typeof message.url === 'string') locationChanged(message.url);
      if (message.type === 'external' && typeof message.url === 'string') await openExternal(message.url);
      if (message.type === 'downloadError') throw new Error('Export failed');
      if (message.type === 'download' && /^\/admin(?:\/|$)/.test(new URL(event.nativeEvent.url).pathname) && typeof message.base64 === 'string' && typeof message.name === 'string') {
        if (message.base64.length > 14 * 1024 * 1024) throw new Error('Export too large');
        setSaving(true);
        const filename = safeFilename(message.name);
        const allowed = /\.(xlsx|csv|pdf)$/i.test(filename);
        if (!allowed || !await Sharing.isAvailableAsync()) throw new Error('Sharing unavailable');
        const file = new File(Paths.cache, filename);
        await file.write(message.base64, { encoding: 'base64' });
        try { await Sharing.shareAsync(file.uri, { dialogTitle: 'PikiPiki Market', mimeType: typeof message.mime === 'string' ? message.mime : undefined }); }
        finally { if (file.exists) file.delete(); }
      }
    } catch {
      Alert.alert(label('Unable to export', 'Imeshindikana kuhifadhi'), label('Please try again, or export from the website in your browser.', 'Jaribu tena au tumia tovuti kwenye kivinjari.'));
    } finally { setSaving(false); }
  }

  return <View style={[styles.screen, { paddingTop: insets.top }]}>
    <View style={styles.content}>
      <WebView<object> ref={web} source={source} style={styles.web}
        applicationNameForUserAgent="PikiPikiMarket/1.0"
        originWhitelist={['https://*', 'tel:*', 'mailto:*', 'whatsapp:*', 'geo:*']}
        sharedCookiesEnabled thirdPartyCookiesEnabled={false}
        javaScriptEnabled domStorageEnabled allowsBackForwardNavigationGestures
        allowsInlineMediaPlayback mediaPlaybackRequiresUserAction
        mixedContentMode="never" allowFileAccess={false} allowUniversalAccessFromFileURLs={false}
        webviewDebuggingEnabled={__DEV__}
        injectedJavaScript={storefrontBridge}
        onMessage={onMessage}
        onNavigationStateChange={(state) => { canGoBack.current = state.canGoBack; locationChanged(state.url); }}
        onLoadStart={() => { setError(false); setLoading(true); setProgress(0); }}
        onLoadProgress={(event) => setProgress(event.nativeEvent.progress)}
        onLoadEnd={() => setLoading(false)}
        onError={() => { setError(true); setLoading(false); }}
        onHttpError={(event) => { if (event.nativeEvent.statusCode >= 400 && isStoreUrl(event.nativeEvent.url) && event.nativeEvent.url === currentUrl.current) setError(true); }}
        onRenderProcessGone={() => { setError(true); setLoading(false); }}
        onContentProcessDidTerminate={() => web.current?.reload()}
        onOpenWindow={(event) => {
          const url = event.nativeEvent.targetUrl;
          if (isStoreUrl(url)) router.replace({ pathname: '/', params: { url } }); else void openExternal(url);
        }}
        onShouldStartLoadWithRequest={(request) => {
          if (request.isTopFrame === false) return true;
          if (isStoreUrl(request.url) || request.url === 'about:blank') return true;
          void openExternal(request.url);
          return false;
        }}
      />
      {loading && !error && <View accessibilityLabel={label('Loading', 'Inapakia')} style={[styles.progress, { width: `${Math.max(5, progress * 100)}%` }]} />}
      {error && <View style={styles.empty}>
        <Image source={require('../../assets/icon.png')} style={styles.logo} />
        <Text style={styles.heading}>{label('Let’s reconnect.', 'Tuunganishe tena.')}</Text>
        <Text style={styles.description}>{label('Check your internet connection and try again. Your shop is still here.', 'Angalia intaneti yako kisha ujaribu tena. Duka lako bado lipo.')}</Text>
        <Pressable accessibilityRole="button" style={styles.retry} onPress={() => { setError(false); setLoading(true); web.current?.reload(); }}><Text style={styles.retryText}>{label('Try again', 'Jaribu tena')}</Text></Pressable>
        <Pressable accessibilityRole="link" onPress={() => void openExternal('tel:+255764400400')} style={styles.call}><Text style={styles.callText}>{label('Call the showroom', 'Piga simu dukani')}</Text></Pressable>
      </View>}
      {saving && <View style={styles.saving}><ActivityIndicator color="#fff" /><Text style={styles.retryText}>{label('Preparing export…', 'Inaandaa faili…')}</Text></View>}
    </View>
    {!keyboard && <View style={[styles.tabs, { paddingBottom: Math.max(insets.bottom, 8) }]} accessibilityRole="tablist">
      {tabs.map((tab) => <Pressable key={tab.key} accessibilityRole="tab" accessibilityState={{ selected: active === tab.key }} accessibilityLabel={label(tab.en, tab.sw)}
        onPress={() => navigateTo(tab.key)}
        style={({ pressed }) => [styles.tab, active === tab.key && styles.selected, pressed && styles.pressed]}>
        <Ionicons name={tab.icon} size={23} color={active === tab.key ? '#fff' : '#aebfdf'} />
        <Text style={[styles.tabText, active === tab.key && styles.selectedText]}>{label(tab.en, tab.sw)}</Text>
      </Pressable>)}
    </View>}
  </View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#123cb0' }, content: { flex: 1, backgroundColor: '#f5f8ff' }, web: { flex: 1, backgroundColor: '#f5f8ff' },
  progress: { position: 'absolute', top: 0, left: 0, height: 3, backgroundColor: '#e30d19' },
  tabs: { flexDirection: 'row', gap: 6, paddingHorizontal: 12, paddingTop: 9, backgroundColor: '#081d48' },
  tab: { flex: 1, minHeight: 57, alignItems: 'center', justifyContent: 'center', gap: 4, borderRadius: 15 }, selected: { backgroundColor: '#e30d19' }, pressed: { opacity: 0.7 },
  tabText: { color: '#aebfdf', fontSize: 11, fontWeight: '600' }, selectedText: { color: '#fff' },
  empty: { ...StyleSheet.absoluteFill, padding: 32, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f8ff' },
  logo: { width: 88, height: 88, borderRadius: 20, marginBottom: 28 }, heading: { color: '#10234b', fontSize: 28, fontWeight: '800', textAlign: 'center' },
  description: { color: '#52617d', fontSize: 16, lineHeight: 25, textAlign: 'center', marginTop: 12, marginBottom: 28, maxWidth: 360 },
  retry: { backgroundColor: '#e30d19', paddingVertical: 15, paddingHorizontal: 34, borderRadius: 28 }, retryText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  call: { padding: 20 }, callText: { color: '#123cb0', fontWeight: '600' }, saving: { ...StyleSheet.absoluteFill, backgroundColor: '#081d48dd', justifyContent: 'center', alignItems: 'center', gap: 12 },
});
