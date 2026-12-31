<template>
  <section class="page-workbench">
    <header class="heading">
      <h1>工作台</h1>
      <span class="date"><CalendarOutlined />{{ today }}</span>
    </header>

    <section class="stats" aria-label="今日概览">
      <article v-for="stat in DAILY_STATS" :key="stat.kind" class="stat">
        <span>{{ stat.title }}</span>
        <strong>{{ number(stat.value) }}</strong>
        <small>
          {{ stat.kind === 'online' ? '较昨日同期' : '较昨日' }}
          <b :class="{ down: stat.value < stat.previous }">
            {{ stat.value < stat.previous ? '↓' : '↑' }}
            {{ ((Math.abs(stat.value - stat.previous) / stat.previous) * 100).toFixed(1) }}%
          </b>
        </small>
        <EntryArtwork :kind="stat.kind" />
      </article>
    </section>

    <div class="charts charts--traffic">
      <section class="panel">
        <header class="panel-head">
          <h2>访问趋势</h2>
          <div class="metrics" role="group" aria-label="选择指标">
            <button
              v-for="(metric, i) in metrics.series"
              :key="metric.name"
              type="button"
              :aria-pressed="selected === i"
              @click="selected = i"
            >
              {{ metric.name }}
            </button>
          </div>
          <div class="period" role="group" aria-label="统计周期">
            <button v-for="n in [7, 14, 30]" :key="n" type="button" :aria-pressed="days === n" @click="days = n">
              近 {{ n }} 天
            </button>
          </div>
        </header>

        <WorkbenchChart
          class="trend"
          :option="trend"
          :label="
            '近' + days + '天' + active.name + '趋势，合计' + active.total + '，单日峰值' + Math.max(...active.data)
          "
        />
      </section>
      <section class="panel">
        <header class="panel-head">
          <h2>终端分布</h2>
          <span>近 {{ days }} 天 {{ active.name }}</span>
          <span v-if="active.change !== null" class="comparison"
            >较上期 {{ active.change < 0 ? '↓' : '↑' }} {{ Math.abs(active.change).toFixed(1) }}%</span
          >
        </header>
        <div class="distribution">
          <div class="ring">
            <WorkbenchChart class="ring__chart" :option="distribution" :label="active.name + '按终端分布'" />
            <div class="ring__total"><span>{{ active.name }}</span><strong>{{ number(active.total) }}</strong></div>
          </div>
          <ul>
            <li v-for="device in devices" :key="device.name">
              <i :style="{ background: device.color }" />
              {{ device.name }}
              <b>{{ number(device.value) }}</b>
              <span>{{ device.percent }}%</span>
            </li>
          </ul>
        </div>
      </section>
    </div>

    <div class="charts">
      <section class="panel">
        <header class="panel-head">
          <h2>最近操作</h2>
          <RouterLink :to="{ name: 'OperationLogs' }">全部日志 <RightOutlined /></RouterLink>
        </header>
        <ul class="operations">
          <li v-for="log in RECENT_OPERATIONS" :key="log.time">
            <span class="operations__user"><i>{{ log.user[0] }}</i>{{ log.user }}</span>
            <span>{{ log.module }}</span>
            <span class="operations__action">{{ log.action }}</span>
            <span>{{ log.time }}</span>
          </li>
        </ul>
      </section>
      <section class="panel">
        <header class="panel-head">
          <h2>热门页面</h2>
          <span>近 {{ days }} 天 浏览量</span>
        </header>
        <ol class="ranking">
          <li v-for="(page, i) in ranking" :key="page.name">
            <RouterLink :to="{ name: page.name }">
              <span class="ranking__index">{{ i + 1 }}</span>
              {{ page.title }}
              <span class="ranking__track"><i :style="{ width: (page.value / ranking[0].value) * 100 + '%' }" /></span>
              <b>{{ number(page.value) }}</b>
            </RouterLink>
          </li>
        </ol>
      </section>
    </div>

    <div class="charts">
      <section class="panel panel--contributions">
        <ContributionCalendar />
      </section>
      <section class="panel">
        <h2>快捷入口</h2>
        <nav class="shortcuts" aria-label="快捷入口">
          <RouterLink v-for="page in shortcuts" :key="page.name" :to="{ name: page.name }">
            <component :is="page.icon" />{{ page.title }}
          </RouterLink>
        </nav>
      </section>
    </div>
  </section>
</template>
<script setup lang="ts">
import { MENU_ROWS } from '@/utils/menu';

import { getDeviceOption, getTrendOption } from './charts';
import { DAILY_STATS, RECENT_OPERATIONS, getDevices, getMetrics, getRanking } from './metrics';
import ContributionCalendar from './components/ContributionCalendar.vue';
import EntryArtwork from './components/EntryArtwork.vue';
import WorkbenchChart from './components/WorkbenchChart.vue';

const shortcuts = MENU_ROWS.flatMap(({ item }) =>
  item.type === 'MENU' && ['SystemUsers', 'SystemRoles', 'SystemMenu', 'MonitorServices'].includes(item.name)
    ? [item]
    : [],
);
const today = new Date().toLocaleDateString('zh-CN', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  weekday: 'long',
});
const number = (value: number) => value.toLocaleString('zh-CN');
const days = ref(14);
const selected = ref(0);
const metrics = computed(() => getMetrics(days.value));
const ranking = computed(() => getRanking(metrics.value.series[0].total));
const active = computed(() => metrics.value.series[selected.value]);
const devices = computed(() => getDevices(active.value.total, active.value.shares));
const trend = computed(() => getTrendOption(metrics.value.dates, active.value.name, active.value.data));
const distribution = computed(() => getDeviceOption(devices.value));
</script>
<style scoped lang="scss" src="./WorkbenchPage.scss"></style>
