<script setup lang="ts">
// Animated icon (lucide-animated style) driven by CSS keyframes in styles/animatedIcons.css.
// The "gr-icon-hot" class is toggled by the shared hover delegate (iconHoverDelegate.ts).
const props = withDefaults(defineProps<{ size?: number | string; strokeWidth?: number | string }>(), { size: 24, strokeWidth: 2 })
</script>

<template>
  <span class="gr-anim-icon gi-x">
    <svg
      aria-hidden="true"
      fill="none"
      :height="props.size"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      :stroke-width="props.strokeWidth"
      viewBox="0 0 24 24"
      :width="props.size"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path class="gi-p1" pathLength="1" d="M18 6 6 18" />
      <path class="gi-p2" pathLength="1"
        d="m6 6 12 12"
      />
    </svg>
  </span>
</template>
