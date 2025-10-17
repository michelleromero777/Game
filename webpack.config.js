// 🔧 Importaciones necesarias
const path = require('path');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
  // Modo producción para optimizar los archivos finales
  mode: 'production',

  // Archivo principal de tu aplicación
  entry: './src/index.js',

  // Carpeta y nombre del archivo de salida
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    publicPath: './', // ✅ Necesario para rutas relativas (GitHub Pages)
  },

  // Configuración del servidor de desarrollo
  devServer: {
    static: './dist',
    port: 3000,
    open: true,
    hot: true,
  },

  // Reglas de carga para JS, CSS, SASS e imágenes
  module: {
    rules: [
      {
        test: /\.js$/, // Archivos JS
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env'],
          },
        },
      },
      {
        test: /\.scss$/, // Archivos SASS
        use: ['style-loader', 'css-loader', 'sass-loader'],
      },
      {
        test: /\.css$/, // Archivos CSS normales
        use: ['style-loader', 'css-loader'],
      },
      {
        test: /\.(woff|woff2|eot|ttf|otf|svg)$/i, // Fuentes o íconos SVG
        type: 'asset/resource',
      },
      {
        test: /\.(png|jpe?g|gif|ico)$/i, // Imágenes
        type: 'asset/resource',
        generator: {
          filename: 'public/img/[name][ext]', // ✅ Mantiene la estructura original
        },
      },
    ],
  },

  // Plugins adicionales
  plugins: [
    // Copia toda la carpeta public a la carpeta dist
    new CopyWebpackPlugin({
      patterns: [
        { from: 'public', to: 'public' }, // ✅ Copia tus imágenes, CSS, sonidos, etc.
      ],
    }),
  ],
};
