import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync, chmodSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes } from 'node:crypto';
import { homedir } from 'node:os';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const signing = resolve(root, '.signing');
const credentialsFile = resolve(signing, 'credentials.json');
const keystore = resolve(signing, 'pikipiki-market.jks');
const javaHome = process.env.JAVA_HOME || '/tmp/pikipiki-java/Contents/Home';
if (!existsSync(resolve(javaHome, 'bin/java'))) throw new Error('Set JAVA_HOME to a JDK 21 installation.');
const sdk = process.env.ANDROID_HOME || resolve(homedir(), 'Library/Android/sdk');
const env = { ...process.env, JAVA_HOME: javaHome, ANDROID_HOME: sdk, ANDROID_SDK_ROOT: sdk, EXPO_PUBLIC_SITE_URL: 'https://www.pikipikimarket.com', NODE_ENV: 'production', EXPO_NO_TELEMETRY: '1', COREPACK_ENABLE_AUTO_PIN: '0' };
function run(command, args, cwd = root) {
  const result = spawnSync(command, args, { cwd, env, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
}
mkdirSync(signing, { recursive: true, mode: 0o700 });
if (!existsSync(credentialsFile)) {
  if (existsSync(keystore)) throw new Error('Keystore exists without credentials. Restore its password; do not replace the signing identity.');
  writeFileSync(credentialsFile, JSON.stringify({ password: randomBytes(32).toString('hex') }), { mode: 0o600 });
}
const credentials = JSON.parse(readFileSync(credentialsFile, 'utf8'));
env.PIKI_KEYSTORE_PASSWORD = credentials.password;
env.PIKI_KEYSTORE_FILE = keystore;
if (!existsSync(keystore)) {
  run(resolve(javaHome, 'bin/keytool'), ['-genkeypair', '-v', '-storetype', 'JKS', '-keystore', keystore, '-alias', 'pikipiki-market', '-keyalg', 'RSA', '-keysize', '3072', '-validity', '10000', '-dname', 'CN=PikiPiki Market, OU=Mobile, O=PikiPiki Market, L=Dar es Salaam, C=TZ', '-storepass:env', 'PIKI_KEYSTORE_PASSWORD', '-keypass:env', 'PIKI_KEYSTORE_PASSWORD']);
  chmodSync(keystore, 0o600);
}
run('npx', ['expo', 'prebuild', '--platform', 'android', '--no-install']);
run('./gradlew', [':app:assembleRelease', '--no-daemon', '--max-workers=2', '-PreactNativeArchitectures=arm64-v8a,x86_64'], resolve(root, 'android'));
const output = resolve(root, '../artifacts');
mkdirSync(output, { recursive: true });
const apk = resolve(output, 'pikipiki-market-1.0.0.apk');
copyFileSync(resolve(root, 'android/app/build/outputs/apk/release/app-release.apk'), apk);
console.log(`Signed APK: ${apk}`);
