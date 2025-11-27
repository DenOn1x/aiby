import { resolve, join } from 'path';
import { readDir } from './gulp/config/read-dir.js';

export const webpackConfig = async (isMode) => {
  const paths = {
    src: resolve('src'),
    build: resolve('dist'),
  };

	const context = join(paths.src, 'scripts');

  return {
    context,
    entry: {
      main: './main.js'
    },
    mode: isMode ? 'development' : 'production',
    output: {
      path: join(paths.build, 'js'),
      filename: '[name].min.js',
      publicPath: '/',
    },
    module: {
      rules: [
        {
          test: /\.m?js$/,
          exclude: [/node_modules/, /libs/],
          use: {
	          loader: 'esbuild-loader',
	          options: { target: 'ES6', },
          },
          resolve: {
            fullySpecified: false,
          },
        },
      ],
    },
  };
};
