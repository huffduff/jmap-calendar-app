import { defineConfig } from 'histoire'
import { HstVue } from '@histoire/plugin-vue'

export default defineConfig({
  plugins: [
    HstVue()
  ],
  setupFile: './src/histoire.setup.ts',
  theme: {
    title: 'JMAP Calendar Components',
    colors: {
      primary: {
        50: '#eff6ff',
        500: '#3b82f6',
        900: '#1e3a8a'
      }
    }
  },
  tree: {
    groups: [
      {
        id: 'ui',
        title: 'UI Components'
      },
      {
        id: 'calendar',
        title: 'Calendar Components'
      },
      {
        id: 'layout',
        title: 'Layout Components'
      }
    ]
  }
})