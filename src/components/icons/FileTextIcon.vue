<script setup lang="ts">
// Animated icon (lucide-animated style) driven by CSS keyframes in styles/animatedIcons.css.
// The "gr-icon-hot" class is toggled by the shared hover delegate (iconHoverDelegate.ts).
const props = withDefaults(defineProps<{ size?: number | string; strokeWidth?: number | string }>(), { size: 24, strokeWidth: 2 })
</script>

<template>
  <span class="gr-anim-icon gi-file-text">
    <svg class="gi-svg"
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
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path class="gi-p1"
        d="M10 9H8"
        stroke="currentColor"
        :stroke-width="props.strokeWidth"
      />
      <path class="gi-p2"
        d="M16 13H8"
        stroke="currentColor"
        :stroke-width="props.strokeWidth"
      />
      <path class="gi-p3"
        d="M16 17H8"
        stroke="currentColor"
        :stroke-width="props.strokeWidth"
      />
    </svg>
  </span>
</template>
