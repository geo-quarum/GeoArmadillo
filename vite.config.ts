/*
# SPDX-FileCopyrightText: 2023 - 2025 TU Dortmund Malte Mues / 2023 - 2026 Constructor University Bremen gGmbH David Ernst Styn
#
# SPDX-License-Identifier: Apache-2.0
# Copyright 2023 - 2025 TU Dortmund Malte Mues / 2023 - 2026 Constructor University Bremen gGmbH David Ernst Styn
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
# http://www.apache.org/licenses/LICENSE-2.0
    #
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.
*/
import { defineConfig, normalizePath } from 'vite'
import vue from '@vitejs/plugin-vue'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import { fileURLToPath, URL } from 'url'

export default defineConfig({
  clearScreen: false,
  server: {
    strictPort: true,
  },
    preview: {
      port:3000
    },
  envPrefix: ['VITE_', 'TAURI_PLATFORM', 'TAURI_ARCH', 'TAURI_FAMILY', 'TAURI_PLATFORM_VERSION', 'TAURI_PLATFORM_TYPE', 'TAURI_DEBUG'],
  build: {
    // Tauri uses Chromium on Windows and WebKit on macOS and Linux
    target: process.env.TAURI_PLATFORM == 'windows' ? 'chrome105' : 'safari13',
    // don't minify for debug builds
    minify: !process.env.TAURI_DEBUG ? 'esbuild' : false,
    // produce sourcemaps for debug builds
    sourcemap: !!process.env.TAURI_DEBUG,
  },
  //This has been set for vue from the vite create script
  plugins: [
      vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) =>
              [
                'field',
                'block',
                'category',
                'xml',
                'mutation',
                'value',
                'sep',
                'shadow',
              ].includes(tag),
        },
      },
    }),
    viteStaticCopy({
      targets: [
        {
          src: normalizePath(fileURLToPath(
              new URL(normalizePath('./node_modules/blockly/media/*'), import.meta.url)
          )),
          dest: 'media',
        },
      ],
    }),
    ],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL(normalizePath("./src"), import.meta.url)),
        },
    },
})
