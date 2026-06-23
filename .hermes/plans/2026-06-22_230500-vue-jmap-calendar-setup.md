# Vue 3 JMAP Calendar App Implementation Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Create a Vue 3 JMAP calendar application with OpenProps CSS, PrimeVue components, Schedule-X calendar, and Histoire style guide system.

**Architecture:** Modern Vue 3 + TypeScript + Vite stack with component-driven development using Histoire for style guides, OpenProps for design tokens, PrimeVue for UI components, and Schedule-X for calendar functionality.

**Tech Stack:** 
- Vue 3 + TypeScript + Vite
- OpenProps CSS with postcss-jit-props
- PrimeVue component library
- Schedule-X calendar library
- Histoire for component documentation
- Pinia for state management

---

## Phase 1: Foundation Setup (Current Status: ✅ Completed)

### Task 1: Initialize Vue 3 Project ✅
- [x] Created Vue 3 project with TypeScript, Router, Pinia, Vitest, ESLint, Prettier
- [x] Initialized git repository with proper configuration
- [x] Added dependencies: OpenProps, PrimeVue, Schedule-X, PostCSS JIT

## Phase 2: Configuration Setup

### Task 2: Configure Vite with PostCSS JIT Props

**Objective:** Set up Vite configuration to use postcss-jit-props for OpenProps integration

**Files:**
- Modify: `vite.config.ts`

**Step 1: Update Vite config with PostCSS plugin**

```typescript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import postcssJitProps from 'postcss-jit-props'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  css: {
    postcss: {
      plugins: [
        postcssJitProps({
          custom_selector: ':where(*)',
          files: [
            'node_modules/open-props/style.css',
            'node_modules/open-props/colors.css',
            'node_modules/open-props/fonts.css'
          ]
        })
      ]
    }
  }
})
```

**Step 2: Test configuration**

Run: `npm run dev`
Expected: Development server starts without errors

**Step 3: Commit**

```bash
git add vite.config.ts
git commit -m "configure postcss-jit-props for OpenProps integration"
```

### Task 3: Set up OpenProps CSS imports

**Objective:** Configure OpenProps CSS imports in the main application

**Files:**
- Create: `src/assets/css/main.css`
- Modify: `src/main.ts`

**Step 1: Create main CSS file**

```css
/* Import OpenProps */
@import 'open-props/style';
@import 'open-props/normalize';
@import 'open-props/colors';

/* Custom CSS variables for calendar app */
:root {
  /* Calendar-specific design tokens */
  --calendar-bg: var(--surface-1);
  --calendar-border: var(--border-1);
  --calendar-text: var(--text-1);
  --calendar-event-bg: var(--brand-1);
  --calendar-event-text: var(--surface-1);
  
  /* Component spacing using OpenProps */
  --component-padding: var(--size-3);
  --component-margin: var(--size-2);
  --component-radius: var(--radius-2);
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  :root {
    --calendar-bg: var(--surface-1);
    --calendar-border: var(--border-1);
    --calendar-text: var(--text-1);
  }
}
```

**Step 2: Update main.ts to import CSS**

```typescript
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'

import App from './App.vue'
import router from './router'

// Import our main CSS
import './assets/css/main.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      prefix: 'p',
      darkModeSelector: 'system'
    }
  }
})

app.mount('#app')
```

**Step 3: Test CSS imports**

Run: `npm run dev`
Expected: Application loads with OpenProps styles applied

**Step 4: Commit**

```bash
git add src/assets/css/main.css src/main.ts
git commit -m "setup OpenProps CSS imports and design tokens"
```

### Task 4: Configure PrimeVue theme integration

**Objective:** Ensure PrimeVue components work well with OpenProps

**Files:**
- Modify: `src/main.ts`
- Create: `src/assets/css/primevue-overrides.css`

**Step 1: Create PrimeVue CSS overrides**

```css
/* PrimeVue + OpenProps integration */

/* Override PrimeVue variables to use OpenProps */
:root {
  --p-primary-color: var(--brand);
  --p-surface-0: var(--surface-1);
  --p-surface-50: var(--surface-2);
  --p-surface-100: var(--surface-3);
  --p-text-color: var(--text-1);
  --p-text-muted-color: var(--text-2);
}

/* Ensure PrimeVue components respect OpenProps spacing */
.p-component {
  font-family: var(--font-family);
}

.p-button {
  border-radius: var(--component-radius);
  padding: var(--size-2) var(--size-3);
}

.p-inputtext {
  border-radius: var(--component-radius);
  padding: var(--size-2);
}
```

**Step 2: Import in main.css**

Add to `src/assets/css/main.css`:
```css
@import './primevue-overrides.css';
```

**Step 3: Test PrimeVue integration**

Run: `npm run dev` and check that PrimeVue components render correctly

**Step 4: Commit**

```bash
git add src/assets/css/primevue-overrides.css src/assets/css/main.css
git commit -m "integrate PrimeVue theme with OpenProps design tokens"
```

## Phase 3: Component Development Setup

### Task 5: Set up Histoire (if compatible)

**Objective:** Try to set up Histoire for component documentation

**Note:** Histoire had dependency conflicts earlier. We'll attempt with legacy peer deps.

**Step 1: Install Histoire with legacy peer deps**

Run: `npm install -D histoire@latest @histoire/plugin-vue@latest --legacy-peer-deps`

**Step 2: If successful, create Histoire config**

Create: `histoire.config.ts`
```typescript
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
        50: 'var(--brand-1)',
        500: 'var(--brand-2)',
      }
    }
  }
})
```

**Step 3: Create Histoire setup file**

Create: `src/histoire.setup.ts`
```typescript
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import './assets/css/main.css'

export function setupApp({ app }) {
  app.use(createPinia())
  app.use(PrimeVue, {
    theme: {
      preset: Aura,
      options: {
        prefix: 'p',
        darkModeSelector: 'system'
      }
    }
  })
}
```

**Step 4: Add Histoire scripts to package.json**

Add to scripts:
```json
{
  "histoire:dev": "histoire dev",
  "histoire:build": "histoire build",
  "histoire:preview": "histoire preview"
}
```

**Step 5: If conflicts persist, document alternative**

If Histoire conflicts persist, document in README that we'll use:
- Vite dev mode for component preview
- Manual component playground pages

**Step 6: Commit**

```bash
git add . && git commit -m "setup Histoire for component documentation (or document alternatives)"
```

### Task 6: Create basic project structure

**Objective:** Set up the standard Vue project structure for our calendar app

**Files:**
- Create: `src/components/calendar/` directory
- Create: `src/components/ui/` directory  
- Create: `src/stores/calendar.ts`
- Create: `src/types/calendar.ts`
- Create: `src/composables/useCalendar.ts`

**Step 1: Create directory structure**

```bash
mkdir -p src/components/{calendar,ui,layout}
mkdir -p src/composables
mkdir -p src/stores
mkdir -p src/types
```

**Step 2: Create calendar types**

Create: `src/types/calendar.ts`
```typescript
export interface CalendarEvent {
  id: string
  title: string
  start: Date
  end: Date
  description?: string
  color?: string
  allDay?: boolean
}

export interface CalendarView {
  type: 'month' | 'week' | 'day'
  date: Date
}

export interface JMAPCalendar {
  id: string
  name: string
  color: string
  events: CalendarEvent[]
}
```

**Step 3: Create calendar store**

Create: `src/stores/calendar.ts`
```typescript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CalendarEvent, CalendarView, JMAPCalendar } from '@/types/calendar'

export const useCalendarStore = defineStore('calendar', () => {
  // State
  const currentView = ref<CalendarView>({
    type: 'month',
    date: new Date()
  })
  
  const calendars = ref<JMAPCalendar[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const allEvents = computed(() => {
    return calendars.value.flatMap(calendar => calendar.events)
  })

  // Actions
  function setView(view: CalendarView) {
    currentView.value = view
  }

  function addCalendar(calendar: JMAPCalendar) {
    calendars.value.push(calendar)
  }

  function addEvent(calendarId: string, event: CalendarEvent) {
    const calendar = calendars.value.find(c => c.id === calendarId)
    if (calendar) {
      calendar.events.push(event)
    }
  }

  return {
    currentView,
    calendars,
    loading,
    error,
    allEvents,
    setView,
    addCalendar,
    addEvent
  }
})
```

**Step 4: Create calendar composable**

Create: `src/composables/useCalendar.ts`
```typescript
import { useCalendarStore } from '@/stores/calendar'
import type { CalendarEvent, CalendarView } from '@/types/calendar'

export function useCalendar() {
  const store = useCalendarStore()

  const changeView = (type: CalendarView['type'], date?: Date) => {
    store.setView({
      type,
      date: date || store.currentView.date
    })
  }

  const navigateDate = (direction: 'prev' | 'next') => {
    const currentDate = new Date(store.currentView.date)
    const { type } = store.currentView

    switch (type) {
      case 'month':
        currentDate.setMonth(currentDate.getMonth() + (direction === 'next' ? 1 : -1))
        break
      case 'week':
        currentDate.setDate(currentDate.getDate() + (direction === 'next' ? 7 : -7))
        break
      case 'day':
        currentDate.setDate(currentDate.getDate() + (direction === 'next' ? 1 : -1))
        break
    }

    store.setView({ type, date: currentDate })
  }

  return {
    currentView: store.currentView,
    calendars: store.calendars,
    allEvents: store.allEvents,
    loading: store.loading,
    error: store.error,
    changeView,
    navigateDate,
    addCalendar: store.addCalendar,
    addEvent: store.addEvent
  }
}
```

**Step 5: Commit**

```bash
git add src/
git commit -m "create basic project structure: types, stores, composables"
```

## Phase 4: Basic Views and Components

### Task 7: Create Calendar View

**Objective:** Create the main calendar view using Schedule-X

**Files:**
- Create: `src/views/CalendarView.vue`
- Modify: `src/router/index.ts`

**Step 1: Create CalendarView component**

```vue
<template>
  <div class="calendar-view">
    <header class="calendar-header">
      <div class="calendar-nav">
        <Button @click="navigateDate('prev')" icon="pi pi-chevron-left" />
        <h2 class="calendar-title">{{ formatDate(currentView.date) }}</h2>
        <Button @click="navigateDate('next')" icon="pi pi-chevron-right" />
      </div>
      
      <div class="calendar-controls">
        <Button 
          v-for="viewType in ['month', 'week', 'day']" 
          :key="viewType"
          :label="viewType"
          :severity="currentView.type === viewType ? 'primary' : 'secondary'"
          @click="changeView(viewType)"
        />
      </div>
    </header>
    
    <main class="calendar-main">
      <div ref="calendarContainer" class="calendar-container"></div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { Button } from 'primevue'
import { Calendar } from '@schedule-x/calendar'
import '@schedule-x/theme-default/dist/calendar.css'
import { useCalendar } from '@/composables/useCalendar'

const { currentView, allEvents, changeView, navigateDate } = useCalendar()

const calendarContainer = ref<HTMLElement>()
let scheduleXCalendar: Calendar | null = null

const formatDate = (date: Date) => {
  return date.toLocaleDateString('en-US', { 
    month: 'long', 
    year: 'numeric',
    day: currentView.value.type === 'day' ? 'numeric' : undefined
  })
}

onMounted(() => {
  if (calendarContainer.value) {
    scheduleXCalendar = new Calendar({
      views: [currentView.value.type],
      defaultView: currentView.value.type,
      selectedDate: currentView.value.date.toISOString().split('T')[0],
      events: allEvents.value.map(event => ({
        id: event.id,
        title: event.title,
        start: event.start.toISOString(),
        end: event.end.toISOString(),
        description: event.description
      }))
    })
    
    scheduleXCalendar.render(calendarContainer.value)
  }
})

// Watch for view changes
watch(currentView, (newView) => {
  if (scheduleXCalendar) {
    scheduleXCalendar.setView(newView.type, newView.date.toISOString().split('T')[0])
  }
}, { deep: true })
</script>

<style scoped>
.calendar-view {
  padding: var(--component-padding);
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--component-margin);
  padding: var(--component-padding);
  background: var(--surface-2);
  border-radius: var(--component-radius);
}

.calendar-nav {
  display: flex;
  align-items: center;
  gap: var(--component-margin);
}

.calendar-title {
  margin: 0;
  color: var(--text-1);
  font-weight: var(--font-weight-6);
}

.calendar-controls {
  display: flex;
  gap: var(--size-1);
}

.calendar-main {
  flex: 1;
  overflow: auto;
}

.calendar-container {
  height: 100%;
  min-height: 600px;
}
</style>
```

**Step 2: Update router**

Ensure `src/router/index.ts` has the calendar route:
```typescript
{
  path: '/calendar',
  name: 'calendar',
  component: () => import('../views/CalendarView.vue')
}
```

**Step 3: Test calendar view**

Run: `npm run dev` and navigate to `/calendar`
Expected: Calendar renders with Schedule-X

**Step 4: Commit**

```bash
git add src/views/CalendarView.vue src/router/index.ts
git commit -m "create main calendar view with Schedule-X integration"
```

### Task 8: Create Navigation Component

**Objective:** Create a navigation component using PrimeVue

**Files:**
- Create: `src/components/layout/AppNavigation.vue`
- Modify: `src/App.vue`

**Step 1: Create navigation component**

```vue
<template>
  <nav class="app-navigation">
    <div class="nav-brand">
      <h1>JMAP Calendar</h1>
    </div>
    
    <Menu :model="menuItems" />
  </nav>
</template>

<script setup lang="ts">
import { Menu } from 'primevue'

const menuItems = [
  {
    label: 'Home',
    icon: 'pi pi-home',
    route: '/'
  },
  {
    label: 'Calendar',
    icon: 'pi pi-calendar',
    route: '/calendar'
  },
  {
    label: 'About',
    icon: 'pi pi-info-circle',
    route: '/about'
  }
]
</script>

<style scoped>
.app-navigation {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--component-padding);
  background: var(--surface-2);
  border-bottom: 1px solid var(--border-1);
}

.nav-brand h1 {
  margin: 0;
  color: var(--brand);
  font-size: var(--font-size-4);
  font-weight: var(--font-weight-7);
}
</style>
```

**Step 2: Update App.vue**

```vue
<template>
  <div id="app">
    <AppNavigation />
    <main class="app-main">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
import AppNavigation from './components/layout/AppNavigation.vue'
</script>

<style>
#app {
  font-family: var(--font-family);
  color: var(--text-1);
  background-color: var(--surface-1);
  min-height: 100vh;
}

.app-main {
  padding: var(--component-padding);
}
</style>
```

**Step 3: Test navigation**

Run: `npm run dev`
Expected: Navigation appears and routing works

**Step 4: Commit**

```bash
git add src/components/layout/AppNavigation.vue src/App.vue
git commit -m "add navigation component with PrimeVue Menu"
```

## Phase 5: Documentation and Polish

### Task 9: Update README

**Objective:** Document the project setup and usage

**Files:**
- Modify: `README.md`

**Step 1: Write comprehensive README**

```markdown
# JMAP Calendar App

A modern Vue 3 calendar application built with TypeScript, OpenProps CSS, PrimeVue components, and Schedule-X calendar library.

## Features

- 📅 Modern calendar interface with Schedule-X
- 🎨 Design system powered by OpenProps
- 🧩 UI components from PrimeVue
- 📱 Responsive design
- 🌙 Dark mode support
- 📖 Component documentation (Histoire planned)
- ✅ Unit testing with Vitest
- 🔧 TypeScript for type safety

## Tech Stack

- **Framework:** Vue 3 + TypeScript + Vite
- **Styling:** OpenProps CSS with PostCSS JIT Props
- **UI Library:** PrimeVue
- **Calendar:** Schedule-X
- **State Management:** Pinia
- **Testing:** Vitest + Vue Test Utils
- **Linting:** ESLint + Prettier

## Development

### Prerequisites

- Node.js ^22.18.0 || >=24.12.0
- npm or yarn

### Setup

```bash
# Clone and install dependencies
git clone <repository-url>
cd jmap-calendar-app
npm install

# Start development server
npm run dev

# Run tests
npm run test:unit

# Build for production
npm run build

# Preview production build
npm run preview
```

### Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test:unit` - Run unit tests
- `npm run lint` - Run linters
- `npm run format` - Format code

### Project Structure

```
src/
├── components/
│   ├── calendar/     # Calendar-specific components
│   ├── layout/       # Layout components
│   └── ui/           # Reusable UI components
├── composables/      # Vue composition functions
├── stores/           # Pinia stores
├── types/            # TypeScript type definitions
├── views/            # Route components
└── assets/
    └── css/          # Stylesheets
```

## Design System

This project uses OpenProps for design tokens and PrimeVue for components:

- **Colors:** OpenProps color scale with semantic tokens
- **Typography:** OpenProps font system
- **Spacing:** OpenProps size scale
- **Components:** PrimeVue components styled with OpenProps

## Contributing

1. Follow the established code style (Prettier + ESLint)
2. Write tests for new components
3. Update documentation as needed
4. Use conventional commit messages
```

**Step 2: Commit**

```bash
git add README.md
git commit -m "update README with project documentation"
```

### Task 10: Create sample calendar data

**Objective:** Add some sample data to showcase the calendar

**Files:**
- Create: `src/data/sampleEvents.ts`
- Modify: `src/stores/calendar.ts`

**Step 1: Create sample data**

```typescript
import type { CalendarEvent, JMAPCalendar } from '@/types/calendar'

export const sampleCalendars: JMAPCalendar[] = [
  {
    id: 'personal',
    name: 'Personal',
    color: '#3b82f6',
    events: [
      {
        id: '1',
        title: 'Morning Meeting',
        start: new Date(2026, 5, 23, 9, 0),
        end: new Date(2026, 5, 23, 10, 0),
        description: 'Team standup meeting'
      },
      {
        id: '2', 
        title: 'Lunch Break',
        start: new Date(2026, 5, 23, 12, 0),
        end: new Date(2026, 5, 23, 13, 0),
        allDay: false
      },
      {
        id: '3',
        title: 'Project Review',
        start: new Date(2026, 5, 24, 14, 0),
        end: new Date(2026, 5, 24, 15, 30),
        description: 'Quarterly project review'
      }
    ]
  },
  {
    id: 'work',
    name: 'Work',
    color: '#10b981',
    events: [
      {
        id: '4',
        title: 'Client Call',
        start: new Date(2026, 5, 25, 10, 0),
        end: new Date(2026, 5, 25, 11, 0),
        description: 'Call with client about project requirements'
      }
    ]
  }
]
```

**Step 2: Load sample data in store**

Add to calendar store initialization:
```typescript
// In stores/calendar.ts, add an init function
function initWithSampleData() {
  import('@/data/sampleEvents').then(({ sampleCalendars }) => {
    calendars.value = sampleCalendars
  })
}

// Export the function
return {
  // ... existing returns
  initWithSampleData
}
```

**Step 3: Load data in main.ts**

```typescript
// In main.ts, after app creation
const app = createApp(App)
// ... existing setup

app.mount('#app')

// Load sample data
import { useCalendarStore } from './stores/calendar'
const calendarStore = useCalendarStore()
calendarStore.initWithSampleData()
```

**Step 4: Test sample data**

Run: `npm run dev` and check calendar shows sample events

**Step 5: Commit**

```bash
git add src/data/sampleEvents.ts src/stores/calendar.ts src/main.ts
git commit -m "add sample calendar data for development"
```

## Summary

This plan creates a complete Vue 3 JMAP calendar application with:

✅ **Foundation:** Vue 3 + TypeScript + proper tooling
✅ **Styling:** OpenProps + PostCSS JIT + PrimeVue integration  
✅ **Calendar:** Schedule-X integration
✅ **Architecture:** Pinia stores + composables + TypeScript types
✅ **Components:** Reusable component structure
✅ **Documentation:** README + sample data

**Next steps after plan execution:**
1. Add Histoire for component documentation (if dependency conflicts resolve)
2. Implement JMAP protocol integration
3. Add event CRUD operations
4. Enhance calendar customization
5. Add more PrimeVue components as needed

**Repository follows git standards:**
- Frequent, atomic commits
- Clear commit messages
- Proper branch management ready
- Documentation included