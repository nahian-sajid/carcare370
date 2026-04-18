const { getDefaultConfig } = require("expo/metro-config");

module.exports = (async () => {
  const config = await getDefaultConfig(__dirname);
  // Extend the extraNodeModules with polyfills provided by node-libs-react-native
  config.resolver.extraNodeModules = {
    ...config.resolver.extraNodeModules,
    ...require("node-libs-react-native"),
  };
  return config;
})();
