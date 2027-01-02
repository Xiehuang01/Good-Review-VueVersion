<script setup lang="ts">
// Animated icon (lucide-animated style) driven by CSS keyframes in styles/animatedIcons.css.
// The "gr-icon-hot" class is toggled by the shared hover delegate (iconHoverDelegate.ts).
const props = withDefaults(defineProps<{ size?: number | string; strokeWidth?: number | string }>(), { size: 24, strokeWidth: 2 })
</script>

<template>
  <span class="gr-anim-icon gi-languages">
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
      <path class="gi-p1" pathLength="1" d="m5 8 6 6" />
      <path class="gi-p2" pathLength="1"
        d="m4 14 6-6 3-3"
      />
      <path class="gi-p3" pathLength="1" d="M2 5h12" />
      <path class="gi-p4" pathLength="1" d="M7 2h1" />
      <path class="gi-p5" pathLength="1"
        d="m22 22-5-10-5 10"
      />
      <path class="gi-p6" pathLength="1" d="M14 18h6" />
    </svg>
  </span>
</template>
