<script setup lang="ts">
// Animated icon (lucide-animated style) driven by CSS keyframes in styles/animatedIcons.css.
// The "gr-icon-hot" class is toggled by the shared hover delegate (iconHoverDelegate.ts).
const props = withDefaults(defineProps<{ size?: number | string; strokeWidth?: number | string }>(), { size: 24, strokeWidth: 2 })
</script>

<template>
  <span class="gr-anim-icon gi-book-marked">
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
      <path class="gi-p1"
        d="M10 2v8l3-3 3 3V2"
       
      />
      <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" />
    </svg>
  </span>
</template>
