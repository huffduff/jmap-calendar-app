<template>
  <Story
    title="UI/AppButton"
    :layout="{ type: 'grid', width: '50%' }"
  >
    <template #default="{ state }">
      <div style="padding: 20px;">
        <AppButton
          :label="state.label"
          :icon="state.icon"
          :variant="state.variant"
          :size="state.size"
          :disabled="state.disabled"
          @click="logClick"
        />
      </div>
    </template>

    <template #controls>
      <HstText 
        v-model="state.label" 
        title="Label"
      />
      <HstSelect
        v-model="state.variant"
        title="Variant"
        :options="[
          { label: 'Primary', value: 'primary' },
          { label: 'Secondary', value: 'secondary' },
          { label: 'Outline', value: 'outline' },
          { label: 'Ghost', value: 'ghost' }
        ]"
      />
      <HstSelect
        v-model="state.size"
        title="Size"
        :options="[
          { label: 'Small', value: 'small' },
          { label: 'Medium', value: 'medium' },
          { label: 'Large', value: 'large' }
        ]"
      />
      <HstText 
        v-model="state.icon" 
        title="Icon (PrimeIcons class)"
      />
      <HstCheckbox 
        v-model="state.disabled" 
        title="Disabled"
      />
    </template>
  </Story>

  <Variant title="All Variants" icon="carbon:apps">
    <div style="display: grid; gap: 1rem; padding: 1rem;">
      <div style="display: flex; gap: 1rem; align-items: center;">
        <AppButton label="Primary" variant="primary" />
        <AppButton label="Secondary" variant="secondary" />
        <AppButton label="Outline" variant="outline" />
        <AppButton label="Ghost" variant="ghost" />
      </div>
    </div>
  </Variant>

  <Variant title="All Sizes" icon="heroicons-outline:view-grid">
    <div style="display: grid; gap: 1rem; padding: 1rem;">
      <div style="display: flex; gap: 1rem; align-items: center;">
        <AppButton label="Small" size="small" />
        <AppButton label="Medium" size="medium" />
        <AppButton label="Large" size="large" />
      </div>
    </div>
  </Variant>

  <Variant title="With Icons" icon="heroicons-outline:sparkles">
    <div style="display: grid; gap: 1rem; padding: 1rem;">
      <div style="display: flex; gap: 1rem; align-items: center;">
        <AppButton label="Save" icon="pi-save" variant="primary" />
        <AppButton label="Delete" icon="pi-trash" variant="outline" />
        <AppButton icon="pi-cog" variant="ghost" />
        <AppButton label="Download" icon="pi-download" />
      </div>
    </div>
  </Variant>

  <Variant title="Disabled States" icon="heroicons-outline:ban">
    <div style="display: grid; gap: 1rem; padding: 1rem;">
      <div style="display: flex; gap: 1rem; align-items: center;">
        <AppButton label="Primary" variant="primary" disabled />
        <AppButton label="Secondary" variant="secondary" disabled />
        <AppButton label="Outline" variant="outline" disabled />
        <AppButton label="Ghost" variant="ghost" disabled />
      </div>
    </div>
  </Variant>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import AppButton from './AppButton.vue'

const state = reactive({
  label: 'Click me',
  variant: 'primary' as const,
  size: 'medium' as const,
  icon: '',
  disabled: false
})

function logClick(event: Event) {
  console.log('Button clicked!', event)
}
</script>