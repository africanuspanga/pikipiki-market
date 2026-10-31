const { withAppBuildGradle } = require('expo/config-plugins');

module.exports = function withLocalSigning(config) {
  return withAppBuildGradle(config, (config) => {
    let source = config.modResults.contents;
    if (source.includes('// PikiPiki local release signing')) return config;
    source = source.replace('    signingConfigs {', `    // PikiPiki local release signing: secrets are supplied by the local build script.
    def pikiKeyFile = System.getenv('PIKI_KEYSTORE_FILE')
    if (gradle.startParameter.taskNames.any { it.toLowerCase().contains('release') } && !pikiKeyFile) {
        throw new GradleException('Build releases using npm run build:apk so the private signing key is loaded.')
    }
    signingConfigs {
        if (pikiKeyFile) {
            pikiRelease {
                storeFile file(pikiKeyFile)
                storePassword System.getenv('PIKI_KEYSTORE_PASSWORD')
                keyAlias 'pikipiki-market'
                keyPassword System.getenv('PIKI_KEYSTORE_PASSWORD')
            }
        }`);
    const marker = source.indexOf('        release {');
    if (marker < 0) throw new Error('Could not locate Android release configuration');
    source = source.slice(0, marker) + source.slice(marker).replace('signingConfig signingConfigs.debug', 'signingConfig pikiKeyFile ? signingConfigs.pikiRelease : signingConfigs.debug');
    config.modResults.contents = source;
    return config;
  });
};
