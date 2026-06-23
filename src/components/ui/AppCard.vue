<template>
  <div :class="cardClasses">
    <header v-if="$slots.header || title" class="card__header">
      <slot name="header">
        <h3 v-if="title" class="card__title">{{ title }}</h3>
      </slot>
    </header>
    
    <div class="card__content">
      <slot />
    </div>
    
    <footer v-if="$slots.footer" class="card__footer">
      <slot name="footer" />
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  title?: string
  variant?: 'default' | 'elevated' | 'outlined'
  padding?: 'none' | 'small' | 'medium' | 'large'
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  padding: 'medium'
})

const cardClasses = computed(() => {
  return [
    'card',
    `card--${props.variant}`,
    `card--padding-${props.padding}`
  ]
})
</script>

<style scoped>
/* Base card styles using OpenProps */
.card {
  --card-bg: var(--surface-2);
  --card-border: var(--border-1);
  --card-border-radius: var(--radius-3);
  --card-padding: var(--size-3);
  --card-gap: var(--size-3);

  display: flex;
  flex-direction: column;
  background-color: var(--card-bg);
  border-radius: var(--card-border-radius);
  overflow: hidden;
}

/* Variants */
.card--default {
  border: 1px solid var(--card-border);
}

.card--elevated {
  border: 1px solid var(--card-border);
  box-shadow: var(--shadow-3);
}

.card--outlined {
  border: 2px solid var(--card-border);
}

/* Padding variants */
.card--padding-none .card__content {
  padding: 0;
}

.card--padding-small .card__content {
  padding: var(--size-2);
}

.card--padding-medium .card__content {
  padding: var(--card-padding);
}

.card--padding-large .card__content {
  padding: var(--size-4);
}

/* Header styles */
.card__header {
  padding: var(--card-padding);
  border-bottom: 1px solid var(--card-border);
  background-color: var(--surface-1);
}

.card__title {
  margin: 0;
  font-size: var(--font-size-3);
  font-weight: var(--font-weight-6);
  color: var(--text-1);
}

/* Content styles */
.card__content {
  flex: 1;
  padding: var(--card-padding);
}

/* Footer styles */
.card__footer {
  padding: var(--card-padding);
  border-top: 1px solid var(--card-border);
  background-color: var(--surface-1);
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .card {
    --card-bg: var(--surface-2);
    --card-border: var(--border-1);
  }
  
  .card__header,
  .card__footer {
    background-color: var(--surface-1);
  }
}
</style>