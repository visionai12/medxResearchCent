import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import zlib from 'zlib';

/**
 * Custom zero-dependency pre-compression plugin for GZIP and Brotli.
 * Generates .gz and .br pre-compressed files at build time for static hosts
 * and web servers (Nginx, Caddy, Cloudflare, Apache, Firebase) that support static compression.
 */
function precompressPlugin(): Plugin {
  return {
    name: 'vite-plugin-precompress',
    apply: 'build',
    enforce: 'post',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) return;

      const compressFile = (filePath: string) => {
        const ext = path.extname(filePath).toLowerCase();
        if (!['.html', '.js', '.css', '.svg', '.json', '.xml', '.txt'].includes(ext)) {
          return;
        }
        if (filePath.endsWith('.gz') || filePath.endsWith('.br')) {
          return;
        }

        const stat = fs.statSync(filePath);
        if (stat.size < 256) return; // Skip tiny assets

        const content = fs.readFileSync(filePath);

        // Generate maximum level GZIP (.gz)
        const gzipped = zlib.gzipSync(content, { level: 9 });
        fs.writeFileSync(`${filePath}.gz`, gzipped);

        // Generate maximum quality Brotli (.br)
        const brotlied = zlib.brotliCompressSync(content, {
          params: {
            [zlib.constants.BROTLI_PARAM_QUALITY]: 11,
          },
        });
        fs.writeFileSync(`${filePath}.br`, brotlied);
      };

      const walk = (dir: string) => {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        for (const entry of entries) {
          const fullPath = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(fullPath);
          } else if (entry.isFile()) {
            compressFile(fullPath);
          }
        }
      };

      walk(distDir);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), precompressPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      target: 'es2020',
      cssCodeSplit: true,
      minify: 'esbuild',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/firebase') || id.includes('node_modules/@firebase')) {
              return 'vendor-firebase';
            }
            if (id.includes('node_modules/lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('node_modules/react') || id.includes('node_modules/react-dom')) {
              return 'vendor-core';
            }
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
