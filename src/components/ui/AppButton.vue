<template>
  <button 
    :class="buttonClasses"
    :disabled="disabled"
    @click="handleClick"
  >
    <i v-if="icon" :class="['pi', icon]" />
    <span v-if="label">{{ label }}</span>
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  label?: string
  icon?: string
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'secondary',
  size: 'medium',
  disabled: false
})

const emit = defineEmits<{
  click: [event: Event]
}>()

const buttonClasses = computed(() => {
  const base = 'btn'
  const variant = `btn--${props.variant}`
  const size = `btn--${props.size}`
  
  return [base, variant, size, {
    'btn--disabled': props.disabled,
    'btn--with-icon': props.icon
  }]
})

const handleClick = (event: Event) => {
  if (!props.disabled) {
    emit('click', event)
  }
}
</script>

<style scoped>
/* Base button styles using OpenProps */
.btn {
  --btn-padding-x: var(--size-3);
  --btn-padding-y: var(--size-2);
  --btn-border-radius: var(--radius-2);
  --btn-font-size: var(--font-size-1);
  --btn-font-weight: var(--font-weight-5);
  --btn-transition: all 0.2s ease;

  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--size-1);
  
  padding: var(--btn-padding-y) var(--btn-padding-x);
  border: 1px solid transparent;
  border-radius: var(--btn-border-radius);
  
  font-family: inherit;
  font-size: var(--btn-font-size);
  font-weight: var(--btn-font-weight);
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  
  transition: var(--btn-transition);
}

.btn:focus {
  outline: 2px solid var(--brand-1);
  outline-offset: 2px;
}

/* Variants */
.btn--primary {
  background-color: var(--brand-1);
  border-color: var(--brand-1);
  color: var(--surface-1);
}

.btn--primary:hover:not(.btn--disabled) {
  background-color: var(--brand-2);
  border-color: var(--brand-2);
  transform: translateY(-1px);
  box-shadow: var(--shadow-3);
}

.btn--secondary {
  background-color: var(--surface-2);
  border-color: var(--border-1);
  color: var(--text-1);
}

.btn--secondary:hover:not(.btn--disabled) {
  background-color: var(--surface-3);
  border-color: var(--border-2);
  transform: translateY(-1px);
}

.btn--outline {
  background-color: transparent;
  border-color: var(--brand-1);
  color: var(--brand-1);
}

.btn--outline:hover:not(.btn--disabled) {
  background-color: var(--brand-1);
  color: var(--surface-1);
}

.btn--ghost {
  background-color: transparent;
  border-color: transparent;
  color: var(--text-1);
}

.btn--ghost:hover:not(.btn--disabled) {
  background-color: var(--surface-2);
  color: var(--text-1);
}

/* Sizes */
.btn--small {
  --btn-padding-x: var(--size-2);
  --btn-padding-y: var(--size-1);
  --btn-font-size: var(--font-size-0);
}

.btn--large {
  --btn-padding-x: var(--size-4);
  --btn-padding-y: var(--size-3);
  --btn-font-size: var(--font-size-2);
}

/* States */
.btn--disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

.btn--with-icon {
  padding-left: var(--size-2);
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .btn--secondary {
    background-color: var(--surface-2);
    border-color: var(--border-1);
    color: var(--text-1);
  }
  
  .btn--ghost {
    color: var(--text-1);
  }
  
  .btn--ghost:hover:not(.btn--disabled) {
    background-color: var(--surface-3);
  }
}
</style>