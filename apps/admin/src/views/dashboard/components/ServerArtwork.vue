<template>
  <svg
    class="server"
    viewBox="0 0 300 180"
    preserveAspectRatio="xMaxYMid meet"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient :id="id + '-flow'">
        <stop stop-color="#b3c9fe" stop-opacity="0" />
        <stop offset=".45" stop-color="#afc5ff" stop-opacity=".5" />
        <stop offset="1" stop-color="#bcc7ff" stop-opacity=".28" />
      </linearGradient>
      <linearGradient :id="id + '-edge'">
        <stop stop-color="#dfe8ff" />
        <stop offset=".08" stop-color="#f6faff" />
        <stop offset=".43" stop-color="#fafbff" />
        <stop offset=".55" stop-color="#c9d9ff" />
        <stop offset=".81" stop-color="#eff4ff" />
        <stop offset="1" stop-color="#c6d4ff" />
      </linearGradient>
      <linearGradient :id="id + '-lid'" x2=".8" y2="1">
        <stop stop-color="#fff" />
        <stop offset="1" stop-color="#e4eaff" />
      </linearGradient>
      <g :id="id + '-unit'">
        <path d="M-62 0v18q0 5 9 8l42 14q11 3 22 0l42-14q9-3 9-8V0" :fill="'url(#' + id + '-edge)'" stroke="#d6e1fa" />
        <path
          d="M-54-6-11-21Q0-25 11-21L54-6Q70 0 54 6L11 21Q0 25-11 21L-54 6Q-70 0-54-6Z"
          :fill="'url(#' + id + '-lid)'"
          stroke="#cad9ff"
        />
        <path d="M-61 1Q-60 4-54 6L-11 21Q0 25 11 21L54 6Q60 4 61 1" stroke="white" stroke-width="2" />
        <g transform="matrix(1 .34 0 1 -49 18)">
          <ellipse v-for="n in 3" :key="n" :cx="n * 7" rx="2" ry="2.7" fill="#40ceae" />
        </g>
      </g>
    </defs>
    <g :stroke="'url(#' + id + '-flow)'" stroke-width=".9">
      <path
        v-for="n in 6"
        :key="n"
        :d="'M0 ' + (40 + n * 18) + ' C92 ' + (8 + n * 6) + ' 145 ' + (170 - n * 7) + ' 300 ' + (20 + n * 17)"
      />
    </g>
    <g v-for="layer in [2, 1, 0]" :key="layer" :transform="'translate(198 ' + (53 + layer * 31) + ') scale(.9)'">
      <use :href="'#' + id + '-unit'" :style="{ animationDelay: -layer * 1.2 + 's' }" />
    </g>
  </svg>
</template>

<script setup lang="ts">
const id = useId();
</script>

<style scoped lang="scss">
.server {
  position: absolute;
  inset: 0 0 0 auto;
  height: 100%;
  width: 60%;
  pointer-events: none;
  use {
    filter: drop-shadow(0 6px 5px #4d6bca2e);
    @media (prefers-reduced-motion: no-preference) {
      animation: hover-layer 6s ease-in-out infinite;
    }
  }
}
@keyframes hover-layer {
  50% {
    transform: translateY(-4px);
  }
}
</style>
