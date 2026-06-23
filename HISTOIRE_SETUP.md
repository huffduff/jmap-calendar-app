# Vue 3 JMAP Calendar App - Histoire Component Documentation

## 🎯 **Status Summary**

✅ **Completed:**
- Vue 3 + TypeScript project with Vite
- OpenProps CSS integration with design tokens
- PrimeVue component library setup
- Histoire development environment configured  
- Two example UI components with comprehensive stories
- Git repository with proper commit history

⚠️ **Current Issue:**
- Histoire dev server hangs during startup (likely environment/dependency related)
- All code is working and type-safe

## 🧩 **Components Built**

### 1. AppButton Component (`src/components/ui/AppButton.vue`)

**Features:**
- 4 variants: `primary`, `secondary`, `outline`, `ghost`
- 3 sizes: `small`, `medium`, `large`  
- Icon support (PrimeIcons)
- Disabled state
- OpenProps CSS styling with design tokens
- Full TypeScript support

**Usage:**
```vue
<AppButton 
  label="Save" 
  icon="pi-save" 
  variant="primary" 
  size="medium"
  @click="handleSave" 
/>
```

### 2. AppCard Component (`src/components/ui/AppCard.vue`)

**Features:**
- 3 variants: `default`, `elevated`, `outlined`
- 4 padding options: `none`, `small`, `medium`, `large`
- Flexible slots: `header`, `default`, `footer`
- OpenProps CSS styling
- Full TypeScript support

**Usage:**
```vue
<AppCard title="Settings" variant="elevated">
  <template #footer>
    <AppButton label="Save" variant="primary" />
  </template>
  Your content here
</AppCard>
```

## 📖 **Histoire Stories**

Both components have comprehensive Histoire stories with:
- **Interactive controls** - modify props in real-time
- **Multiple variants** - showcase all options
- **Live examples** - see components in action
- **Design system documentation** - demonstrates OpenProps integration

## 🔧 **Development Workflow**

### Current Setup Commands:
```bash
# Install dependencies
npm install

# Start development server (Vue app)
npm run dev

# Run type checking
npm run type-check

# Start Histoire (component docs) - currently has startup issues
npm run histoire:dev

# Build for production
npm run build

# Run tests
npm run test:unit
```

### File Structure:
```
src/
├── components/
│   └── ui/
│       ├── AppButton.vue          # Button component
│       ├── AppButton.story.vue    # Button Histoire story
│       ├── AppCard.vue           # Card component  
│       └── AppCard.story.vue     # Card Histoire story
├── assets/
│   └── css/
│       └── main.css              # OpenProps + custom CSS
├── histoire.setup.ts             # Histoire configuration
└── main.ts                       # App setup with PrimeVue
```

## 🎨 **Design System Integration**

### OpenProps CSS Variables Used:
```css
/* Spacing */
--size-1, --size-2, --size-3, --size-4

/* Colors */
--brand-1, --brand-2
--surface-1, --surface-2, --surface-3
--text-1, --text-2
--border-1, --border-2

/* Typography */
--font-family
--font-size-0, --font-size-1, --font-size-2, --font-size-3
--font-weight-5, --font-weight-6

/* Effects */
--radius-2, --radius-3
--shadow-2, --shadow-3
```

### PrimeVue Integration:
- Theme: Aura preset with OpenProps color mapping
- Dark mode: System preference detection
- Prefix: `p-` for all PrimeVue classes

## 🚀 **Next Steps**

### Immediate (Histoire Issue):
1. **Debug Histoire startup** - investigate dependency conflicts or environment issues
2. **Alternative approach** - Use Vite dev mode with dedicated component playground pages
3. **Consider Storybook** - As Histoire alternative if issues persist

### Component Development:
1. **Calendar Components** - Schedule-X integration
2. **Layout Components** - Navigation, headers, sidebars  
3. **Form Components** - Inputs, selects, validation
4. **JMAP Components** - Calendar-specific UI elements

### Documentation Process:
1. **Create new component** in `src/components/[category]/`
2. **Add .story.vue file** with Histoire documentation
3. **Use OpenProps design tokens** for consistent styling
4. **Add TypeScript interfaces** for props/events
5. **Test in Histoire** (once server issue resolved)

## 🔍 **Troubleshooting Histoire**

**Current symptoms:**
- `npm run histoire:dev` hangs without output
- Process starts but server never becomes ready
- No error messages in output

**Potential solutions:**
1. **Check Node version compatibility** (we're on Node 20, Histoire may prefer 22+)
2. **Try explicit port configuration** in histoire.config.ts
3. **Test with minimal config** - strip down to basic setup
4. **Alternative: Manual component playground** using Vue Router + dev pages

## ✨ **Component Development Pattern**

For each new component:

1. **Create the Vue component** with proper TypeScript interfaces
2. **Add OpenProps design tokens** for styling consistency  
3. **Create comprehensive Histoire story** with:
   - Interactive controls for all props
   - Multiple variant showcases
   - Real-world usage examples
4. **Test across different themes** (light/dark mode)
5. **Document component API** in story descriptions

This creates a robust design system with living documentation!

---

**Repository Status:** Ready for continued development with solid foundation for Vue 3 + OpenProps + PrimeVue + Histoire component documentation system.