const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

/**
 * Metro configuration
 * https://facebook.github.io/metro/docs/configuration
 *
 * @type {import('metro-config').MetroConfig}
 */
const config = {
  resolver: {
    alias: {
      '@': './src',
      '@components': './src/components',
      '@pages': './src/pages',
      '@services': './src/services',
      '@context': './src/context',
      '@hooks': './src/hooks',
      '@utils': './src/utils',
      '@assets': './src/assets',
      '@types': './src/types',
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
