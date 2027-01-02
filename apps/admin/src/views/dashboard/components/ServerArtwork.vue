<template>
  <svg
    class="server"
    viewBox="0 0 300 180"
    preserveAspectRatio="xMidYMid meet"
    fill="none"
    aria-hidden="true"
    focusable="false"
  >
    <defs>
      <linearGradient :id="id + '-flow'" gradientUnits="userSpaceOnUse" x2="110">
        <stop stop-color="light-dark(#b3c9fe, #3a5ba8)" stop-opacity="0" />
        <stop offset=".55" stop-color="light-dark(#b6ccff, #385591)" stop-opacity=".6" />
        <stop offset="1" stop-color="light-dark(#9ab6ff, #537acc)" stop-opacity=".85" />
      </linearGradient>
      <path v-for="(path, i) in streams" :id="id + '-stream-' + i" :key="i" :d="path" pathLength="100" />
      <linearGradient :id="id + '-edge'">
        <stop stop-color="light-dark(#dfe8ff, #304e85)" />
        <stop offset=".08" stop-color="light-dark(#f6faff, #43629e)" />
        <stop offset=".43" stop-color="light-dark(#fafbff, #3b5387)" />
        <stop offset=".55" stop-color="light-dark(#c9d9ff, #203256)" />
        <stop offset=".81" stop-color="light-dark(#eff4ff, #334e81)" />
        <stop offset="1" stop-color="light-dark(#c6d4ff, #29457b)" />
      </linearGradient>
      <linearGradient :id="id + '-lid'" x2=".8" y2="1">
        <stop stop-color="light-dark(#fff, #536fae)" />
        <stop offset="1" stop-color="light-dark(#e4eaff, #263e6b)" />
      </linearGradient>
      <g :id="id + '-unit'">
        <path
          d="M-62 0v18q0 5 9 8l42 14q11 3 22 0l42-14q9-3 9-8V0"
          :fill="'url(#' + id + '-edge)'"
          stroke="light-dark(#d6e1fa, #405d92)"
        />
        <path
          d="M-54-6-11-21Q0-25 11-21L54-6Q70 0 54 6L11 21Q0 25-11 21L-54 6Q-70 0-54-6Z"
          :fill="'url(#' + id + '-lid)'"
          stroke="light-dark(#cad9ff, #688acc)"
        />
        <path
          d="M-61 1Q-60 4-54 6L-11 21Q0 25 11 21L54 6Q60 4 61 1"
          stroke="light-dark(white, #86afff)"
          stroke-width="2"
        />
        <g transform="matrix(1 .34 0 1 -49 18)">
          <ellipse v-for="n in 3" :key="n" :cx="n * 7" rx="2" ry="2.7" fill="#40ceae" />
        </g>
      </g>
    </defs>
    <g v-for="side in [1, -1]" :key="side" :transform="side === -1 ? 'translate(300 0) scale(-1 1)' : undefined">
      <g v-for="(_, i) in streams" :key="i">
        <use :href="'#' + id + '-stream-' + i" :stroke="'url(#' + id + '-flow)'" />
        <g class="server__light" :style="{ animationDelay: -i * 2.4 + 's' }">
          <use :href="'#' + id + '-stream-' + i" stroke-dasharray="0 102 18 0" stroke-width="1.6" opacity=".45" />
          <use :href="'#' + id + '-stream-' + i" stroke-dasharray="1 119" stroke-width="3" />
        </g>
      </g>
    </g>
    <g v-for="layer in [2, 1, 0]" :key="layer" :transform="'translate(150 ' + (55 + layer * 31) + ') scale(.9)'">
      <use class="server__layer" :href="'#' + id + '-unit'" :style="{ animationDelay: -layer * 1.2 + 's' }" />
    </g>
  </svg>
</template>

<script setup lang="ts">
const id = useId();

// 只定义左侧曲线，右侧镜像复用，光点沿相同的路径向中心移动。
const streams = [
  'M0 33 C48 33 53 80 110 80',
  'M0 60 C45 54 60 89 110 86',
  'M0 90 C46 77 63 98 110 92',
  'M0 120 C42 103 61 96 110 98',
  'M0 148 C48 136 54 104 110 104',
];
</script>

<style scoped lang="scss">
.server {
  position: absolute;
  inset: 0 0 0 auto;
  height: 100%;
  width: 56%;
  pointer-events: none;
  &__light {
    opacity: 0;
    stroke: #79aaff;
    stroke-linecap: round;
    filter: drop-shadow(0 0 3px #559cff);
    @media (prefers-reduced-motion: no-preference) {
      animation: converge 6s linear infinite;
    }
  }
  &__layer {
    filter: drop-shadow(0 6px 5px light-dark(#4d6bca2e, #060a1880));
    @media (prefers-reduced-motion: no-preference) {
      animation: hover-layer 6s ease-in-out infinite;
    }
  }
}
@container (width < 420px) {
  .server {
    width: 50%;
    height: 84%;
  }
}
@keyframes converge {
  0% {
    opacity: 0;
    stroke-dashoffset: 0;
  }
  18%,
  51% {
    opacity: 0.9;
  }
  60%,
  100% {
    opacity: 0;
    stroke-dashoffset: -100;
  }
}
@keyframes hover-layer {
  50% {
    transform: translateY(-4px);
  }
}
</style>
