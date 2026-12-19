import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    // Relative base ensures assets work both at root (/) and GitHub Pages subpaths (/ping24h/)
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'github-pages-full-compat',
        apply: 'build',
        transformIndexHtml(html: string): string {
          // Remove dev/source-only GitHub Pages root redirect guard in compiled output
          return html.replace(
            /\s*<script data-gh-pages-root-guard>[\s\S]*?<\/script>/i,
            ''
          );
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const docsDir = path.resolve(__dirname, 'docs');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');

          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }

          if (fs.existsSync(distDir)) {
            fs.writeFileSync(path.join(distDir, '.nojekyll'), '');
            const indexHtml = path.join(distDir, 'index.html');
            if (fs.existsSync(indexHtml)) {
              fs.copyFileSync(indexHtml, path.join(distDir, '404.html'));
            }
            // Mirror compiled bundle to /docs so GitHub Pages works even on Branch Deploy (root or /docs)
            if (fs.existsSync(docsDir)) {
              fs.rmSync(docsDir, { recursive: true, force: true });
            }
            fs.cpSync(distDir, docsDir, { recursive: true, force: true });
            // Keep /docs lightweight by excluding local debug attachments and redundant unbundled src copies
            const docsAiStudioAssets = path.join(docsDir, 'assets', 'aistudio');
            if (fs.existsSync(docsAiStudioAssets)) {
              fs.rmSync(docsAiStudioAssets, { recursive: true, force: true });
            }
            const docsSrcCopy = path.join(docsDir, 'src');
            if (fs.existsSync(docsSrcCopy)) {
              fs.rmSync(docsSrcCopy, { recursive: true, force: true });
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
      dedupe: ['react', 'react-dom', 'react-is'],
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
