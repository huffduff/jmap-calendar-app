<template>
  <Story
    title="UI/AppCard"
    :layout="{ type: 'grid', width: '400px' }"
  >
    <template #default="{ state }">
      <div style="padding: 20px;">
        <AppCard
          :title="state.title"
          :variant="state.variant"
          :padding="state.padding"
        >
          <template v-if="state.showHeader" #header>
            <div style="display: flex; align-items: center; gap: 1rem;">
              <i class="pi pi-card" />
              <span>Custom Header</span>
            </div>
          </template>
          
          <p>{{ state.content }}</p>
          
          <template v-if="state.showFooter" #footer>
            <div style="display: flex; gap: 1rem;">
              <AppButton label="Cancel" variant="ghost" size="small" />
              <AppButton label="Save" variant="primary" size="small" />
            </div>
          </template>
        </AppCard>
      </div>
    </template>

    <template #controls>
      <HstText 
        v-model="state.title" 
        title="Title"
      />
      <HstSelect
        v-model="state.variant"
        title="Variant"
        :options="[
          { label: 'Default', value: 'default' },
          { label: 'Elevated', value: 'elevated' },
          { label: 'Outlined', value: 'outlined' }
        ]"
      />
      <HstSelect
        v-model="state.padding"
        title="Padding"
        :options="[
          { label: 'None', value: 'none' },
          { label: 'Small', value: 'small' },
          { label: 'Medium', value: 'medium' },
          { label: 'Large', value: 'large' }
        ]"
      />
      <HstTextarea 
        v-model="state.content" 
        title="Content"
        :rows="3"
      />
      <HstCheckbox 
        v-model="state.showHeader" 
        title="Show Custom Header"
      />
      <HstCheckbox 
        v-model="state.showFooter" 
        title="Show Footer"
      />
    </template>
  </Story>

  <Variant title="All Variants" icon="carbon:application">
    <div style="display: grid; gap: 1rem; padding: 1rem; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));">
      <AppCard title="Default Card" variant="default">
        <p>This is a default card with standard border styling.</p>
      </AppCard>
      
      <AppCard title="Elevated Card" variant="elevated">
        <p>This is an elevated card with a subtle shadow for depth.</p>
      </AppCard>
      
      <AppCard title="Outlined Card" variant="outlined">
        <p>This is an outlined card with a thicker border for emphasis.</p>
      </AppCard>
    </div>
  </Variant>

  <Variant title="With Actions" icon="heroicons-outline:cog">
    <div style="display: grid; gap: 1rem; padding: 1rem; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));">
      <AppCard title="Settings">
        <p>Configure your application settings and preferences.</p>
        
        <template #footer>
          <div style="display: flex; justify-content: space-between;">
            <AppButton label="Reset" variant="outline" size="small" />
            <div style="display: flex; gap: 0.5rem;">
              <AppButton label="Cancel" variant="ghost" size="small" />
              <AppButton label="Save" variant="primary" size="small" />
            </div>
          </div>
        </template>
      </AppCard>
      
      <AppCard>
        <template #header>
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <h3 style="margin: 0;">Custom Header</h3>
            <AppButton icon="pi-times" variant="ghost" size="small" />
          </div>
        </template>
        
        <p>This card has a custom header with actions.</p>
        
        <template #footer>
          <AppButton label="Action" variant="primary" size="small" />
        </template>
      </AppCard>
    </div>
  </Variant>

  <Variant title="Padding Options" icon="heroicons-outline:view-grid">
    <div style="display: grid; gap: 1rem; padding: 1rem; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));">
      <AppCard title="No Padding" padding="none">
        <div style="background: var(--brand-1); color: var(--surface-1); padding: 1rem;">
          Content with no card padding
        </div>
      </AppCard>
      
      <AppCard title="Small Padding" padding="small">
        <p>Small padding for compact layouts.</p>
      </AppCard>
      
      <AppCard title="Medium Padding" padding="medium">
        <p>Medium padding (default) for balanced spacing.</p>
      </AppCard>
      
      <AppCard title="Large Padding" padding="large">
        <p>Large padding for spacious layouts.</p>
      </AppCard>
    </div>
  </Variant>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import AppCard from './AppCard.vue'
import AppButton from './AppButton.vue'

const state = reactive({
  title: 'Example Card',
  variant: 'default' as const,
  padding: 'medium' as const,
  content: 'This is the card content. You can add any content here including text, images, buttons, or other components.',
  showHeader: false,
  showFooter: false
})
</script>