<script setup lang="ts">
// Animated icon (lucide-animated style) driven by CSS keyframes in styles/animatedIcons.css.
// The "gr-icon-hot" class is toggled by the shared hover delegate (iconHoverDelegate.ts).
const props = withDefaults(defineProps<{ size?: number | string; strokeWidth?: number | string }>(), { size: 24, strokeWidth: 2 })
</script>

<template>
  <span class="gr-anim-icon gi-layout-dashboard">
    <svg
      aria-hidden="true"
      fill="none"
      :height="props.size"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      :stroke-width="props.strokeWidth"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      :width="props.size"
    >
      <rect class="gi-p1" width="7" height="9" x="3" y="3" rx="1" />
      <rect class="gi-p2" width="7" height="5" x="14" y="3" rx="1" />
      <rect class="gi-p1" width="7" height="9" x="14" y="12" rx="1" />
      <rect class="gi-p2" width="7" height="5" x="3" y="16" rx="1" />
    </svg>
  </span>
</template>
