const { AngularWebpackPlugin } = require('@ngtools/webpack');

module.exports = (config) => {
  config.plugins.push(
    new AngularWebpackPlugin({
      tsconfig: 'tsconfig.json',
      jitMode: true,
    }),
  )

  return config;
}
