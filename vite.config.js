import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// singlefile puts everything in dist/index.html, so it opens with a double-click.
export default defineConfig({ plugins: [react(), viteSingleFile()] });
