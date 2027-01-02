<template>
  <svg class="entry-art" :class="kind" viewBox="0 0 240 190" fill="none" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient :id="id + '-porcelain'" x2="0.78" y2="1">
        <stop stop-color="var(--glint)" />
        <stop offset="1" stop-color="var(--porcelain)" />
      </linearGradient>
      <linearGradient :id="id + '-edge'">
        <stop stop-color="var(--edge)" />
        <stop offset=".45" stop-color="var(--glint)" />
        <stop offset=".53" stop-color="var(--edge)" />
        <stop offset="1" stop-color="var(--rim)" />
      </linearGradient>
      <linearGradient :id="id + '-accent'" x2=".32" y2="1">
        <stop stop-color="var(--highlight)" />
        <stop offset="1" stop-color="var(--accent, currentColor)" />
      </linearGradient>
      <linearGradient :id="id + '-glass'" x2="1" y2=".85">
        <stop stop-color="white" stop-opacity=".95" />
        <stop offset=".54" stop-color="var(--highlight)" stop-opacity=".32" />
        <stop offset="1" stop-color="var(--highlight)" stop-opacity=".71" />
      </linearGradient>
      <pattern :id="id + '-dots'" width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r=".75" fill="currentColor" opacity=".22" />
      </pattern>
      <radialGradient :id="id + '-fade'">
        <stop stop-color="white" />
        <stop offset="1" stop-color="white" stop-opacity="0" />
      </radialGradient>
      <mask :id="id + '-mask'"><rect width="240" height="190" :fill="paint('fade')" /></mask>
      <filter :id="id + '-blur'" x="-50%" y="-80%" width="200%" height="260%">
        <feGaussianBlur stdDeviation="5" />
      </filter>
      <g :id="id + '-deck'" transform="matrix(.91 .48 -.86 .51 0 0)" stroke-width="1.15">
        <rect
          x="-54"
          y="-44"
          width="108"
          height="88"
          rx="11"
          fill="var(--shadow)"
          opacity=".22"
          transform="translate(9 10)"
          :filter="paint('blur')"
        />
        <rect
          x="-54"
          y="-44"
          width="108"
          height="88"
          rx="11"
          transform="translate(4 4)"
          :fill="paint('edge')"
          stroke="var(--rim)"
        />
        <rect x="-54" y="-44" width="108" height="88" rx="11" :fill="paint('porcelain')" stroke="var(--rim)" />
        <rect x="-52" y="-42" width="104" height="84" rx="10" stroke="var(--glint)" />
      </g>
    </defs>
    <rect width="240" height="190" :fill="paint('dots')" :mask="paint('mask')" />
    <g stroke="currentColor" stroke-linecap="round">
      <path d="M30 59h7m-3.5-3.5v7M194 34h5m-2.5-2.5v5M207 147h5m-2.5-2.5v5" opacity=".55" />
      <path :d="orbit" stroke-dasharray="2 4" opacity=".36" />
      <path :d="orbit" class="entry-art__trace" pathLength="100" stroke-dasharray="6 94" stroke-width="1.4" />
    </g>
    <g v-if="kind === 'signup'">
      <g
        v-for="layer in [2, 1, 0]"
        :key="layer"
        class="entry-art__float"
        :style="{ 'animation-delay': -layer * 1.85 + 's' }"
      >
        <g :transform="'translate(' + (124 - layer * 5) + ' ' + (70 + layer * 22) + ')'">
          <use :href="'#' + id + '-deck'" />
          <g v-if="!layer" transform="matrix(.91 .48 -.86 .51 0 0)">
            <rect x="-41" y="-26" width="39" height="47" rx="7" fill="var(--edge)" opacity=".68" />
            <circle cx="-21.5" cy="-10" r="7.8" :fill="paint('accent')" />
            <path d="M-35 12a13.5 12 0 0 1 27 0Z" :fill="paint('accent')" />
            <g stroke="currentColor" stroke-width="4.4" stroke-linecap="round">
              <path d="M10-18h20" />
              <path d="M10-5h31M10 7h23" opacity=".32" />
            </g>
            <path d="M-40 30h77" stroke="var(--rim)" stroke-width="2" stroke-linecap="round" />
          </g>
        </g>
      </g>
      <g class="entry-art__badge">
        <ellipse cx="172" cy="148" rx="30" ry="13" fill="var(--shadow)" opacity=".23" :filter="paint('blur')" />
        <ellipse cx="172" cy="136" rx="31" ry="19" :fill="paint('edge')" stroke="var(--rim)" />
        <ellipse cx="172" cy="132" rx="31" ry="19" fill="white" stroke="var(--rim)" />
        <ellipse cx="172" cy="132" rx="26" ry="15.5" fill="#42cea4" />
        <ellipse cx="172" cy="132" rx="22" ry="12.5" stroke="white" opacity=".52" />
        <path d="M162 132h20m-10-6v12" stroke="white" stroke-width="3.5" stroke-linecap="round" />
      </g>
    </g>
    <g v-else-if="kind === 'group'">
      <use :href="'#' + id + '-deck'" x="118" y="119" />
      <use :href="'#' + id + '-deck'" x="118" y="104" />
      <ellipse cx="121" cy="117" rx="39" ry="9" fill="var(--shadow)" opacity=".24" :filter="paint('blur')" />
      <g v-for="(person, i) in people" :key="i" :transform="person">
        <g class="entry-art__float" :style="{ animationDelay: -i * 1.8 + 's' }" stroke="white" stroke-width="1.5">
          <path d="M-30 30C-30-4 30-4 30 30C30 46-30 46-30 30Z" :fill="paint(i === 2 ? 'accent' : 'edge')" />
          <circle cy="-14" r="19" :fill="paint(i === 2 ? 'accent' : 'porcelain')" />
        </g>
      </g>
    </g>
    <g v-else-if="kind === 'visits'">
      <use :href="'#' + id + '-deck'" x="118" y="113" />
      <use :href="'#' + id + '-deck'" x="118" y="98" />
      <g v-for="(tile, i) in tiles" :key="i" :transform="'translate(' + tile + ')'">
        <g class="entry-art__tile" :style="{ animationDelay: -i * 1.3 + 's' }">
          <g transform="matrix(.91 .48 -.86 .51 0 0)">
            <rect
              x="-17"
              y="-14"
              width="43"
              height="34"
              rx="7"
              fill="var(--shadow)"
              opacity=".32"
              :filter="paint('blur')"
            />
            <rect
              x="-17"
              y="-13"
              width="43"
              height="34"
              rx="7"
              :fill="i === 1 ? 'currentColor' : paint('edge')"
              stroke="var(--rim)"
            />
            <rect
              x="-21"
              y="-17"
              width="43"
              height="34"
              rx="7"
              :fill="i === 1 ? paint('accent') : paint('porcelain')"
              :stroke="i === 1 ? 'white' : 'var(--rim)'"
            />
            <g
              :stroke="i === 1 ? 'white' : 'currentColor'"
              :opacity="i === 1 ? 1 : 0.65"
              stroke-width="3"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path v-if="i === 0" d="M-9-5H9M-9 1H9M-9 7H2" />
              <path v-else-if="i === 1" d="M-8 0h16m-8-8V8" />
              <circle v-else-if="i === 2" r="7" />
              <path v-else d="M-8 5V1M0 5V-7M8 5v-8" />
            </g>
          </g>
        </g>
      </g>
      <g class="entry-art__pointer" color="var(--accent)" stroke-linejoin="round">
        <path d="m163 96 10 37 8-10 11 12 7-6-11-12 13-3Z" fill="var(--shadow)" opacity=".3" :filter="paint('blur')" />
        <path d="m163 88 10 37 8-10 11 12 7-6-11-12 13-3Z" fill="currentColor" stroke="currentColor" stroke-width="3" />
        <path
          d="m163 84 10 37 8-10 11 12 7-6-11-12 13-3Z"
          :fill="paint('porcelain')"
          stroke="var(--rim)"
          stroke-width="1.8"
        />
      </g>
    </g>
    <g v-else>
      <g v-for="level in [124, 107, 90]" :key="level" :transform="'translate(119 ' + level + ')'">
        <use :href="'#' + id + '-deck'" />
        <path d="M-66 15l19 10" stroke="var(--rim)" stroke-width="2.4" stroke-linecap="round" />
        <circle v-for="n in [1, 2, 3]" :key="n" :cx="10 + n * 6" :cy="49 - n * 3.45" r="1.55" fill="currentColor" />
      </g>
      <g class="entry-art__float">
        <g transform="matrix(1 -.475 0 1 66 63)">
          <rect x="3" y="3" width="112" height="69" rx="9" fill="var(--rim)" opacity=".53" />
          <rect width="112" height="69" rx="9" :fill="paint('glass')" stroke="var(--rim)" stroke-width="1.5" />
          <rect x="2" y="2" width="108" height="65" rx="7" stroke="white" opacity=".9" />
          <path d="M12 21h88M12 36h88M12 51h88M24 10v50M44 10v50M64 10v50M84 10v50" stroke="white" opacity=".66" />
          <path :d="pulse" stroke="white" stroke-width="6" stroke-linejoin="round" />
          <path :d="pulse" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" />
          <path
            :d="pulse"
            class="entry-art__pulse"
            pathLength="100"
            stroke="white"
            stroke-width="2.7"
            stroke-dasharray="12 88"
            stroke-linecap="round"
          />
          <circle cx="100" cy="37" r="4" fill="currentColor" stroke="white" stroke-width="2" />
        </g>
      </g>
    </g>
  </svg>
</template>

<script setup lang="ts">
import type { DAILY_STATS } from '../metrics';

interface Props {
  /** 四个统计指标共用透视和光源。 */
  kind: (typeof DAILY_STATS)[number]['kind'];
}
const { kind } = defineProps<Props>();
const id = useId();
const paint = (key: string) => 'url(#' + id + '-' + key + ')';
const orbit = 'M71 77 20 105Q9 112 21 119L102 166Q117 175 132 167L219 119Q230 112 218 105L172 81';
const people = ['translate(85 62) scale(.79)', 'translate(154 62) scale(.79)', 'translate(120 79)'];
const tiles = ['112 58', '157 81', '78 78', '123 102'];
const pulse = 'M12 37h16l7-13 9 27 11-37 10 31 7-15 5 7h23';
</script>
<style scoped lang="scss" src="./EntryArtwork.scss"></style>
