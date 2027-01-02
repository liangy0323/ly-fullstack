<template>
  <BaseScrollbar label="工作台">
    <section class="page-workbench">
      <h1>工作台</h1>
      <div class="overview">
        <section class="panel traffic">
          <header>
            <h2>数据概览</h2>
            <ASelect v-model:value="days" size="small" aria-label="统计周期" :options="periods" />
          </header>
          <div class="stats" aria-label="今日概览">
            <article v-for="stat in DAILY_STATS" :key="stat.kind" class="stat">
              <div>
                {{ stat.title }}
                <strong>{{ number(stat.value) }}</strong>
                <span
                  class="stat__change"
                  :class="{ 'stat__change--down': stat.direction < 0 }"
                  :title="'昨日 ' + number(stat.previous)"
                  :aria-label="'较昨日 ' + stat.change"
                >
                  <ArrowUpOutlined
                    v-if="stat.direction"
                    :style="{ transform: stat.direction < 0 ? 'rotate(135deg)' : 'rotate(45deg)' }"
                    aria-hidden="true"
                  />
                  {{ stat.change }}
                </span>
              </div>
              <EntryArtwork :kind="stat.kind" />
            </article>
          </div>
          <header class="trend-heading">
            <h3>访问趋势</h3>
            <div class="legend">
              <span v-for="metric in metrics.series" :key="metric.name">
                <i :style="{ background: metric.color }" />{{ metric.name }}
              </span>
            </div>
          </header>
          <WorkbenchChart
            class="trend"
            :option="trend"
            :label="'近' + days + '天浏览量、访客数和活跃用户趋势，合计浏览量' + number(metrics.total)"
          />
        </section>

        <section class="panel status">
          <ServerArtwork />
          <h2>系统运行状态</h2>
          <div class="status__state"><i />运行正常</div>
          <div class="status__details">
            <span>可用率<strong>99.98%</strong></span>
            <span>响应时间<strong>{{ RESPONSE_TIME }} ms</strong></span>
          </div>
        </section>

        <section class="panel terminals">
          <h2>终端分布</h2>
          <div class="distribution">
            <div class="ring">
              <WorkbenchChart class="ring__chart" :option="distribution" :label="'近' + days + '天浏览量按终端分布'" />
              <strong>{{ number(metrics.total) }}</strong>
            </div>
            <ul>
              <li v-for="device in metrics.devices" :key="device.name">
                <i :style="{ background: device.color }" />
                {{ device.name }}
                <span>{{ device.percent }}%</span>
              </li>
            </ul>
          </div>
        </section>
      </div>

      <div class="indicators">
        <section v-for="item in indicators" :key="item.title" class="panel indicator">
          <h2>{{ item.title }}</h2>
          <div class="indicator__value">
            <strong>{{ item.value }}</strong>
            <span class="indicator__change" :style="{ color: item.changeColor }" title="较昨日">
              <ArrowUpOutlined
                v-if="item.direction"
                :style="{ transform: item.direction < 0 ? 'rotate(135deg)' : 'rotate(45deg)' }"
                aria-hidden="true"
              />
              {{ item.change }}
            </span>
          </div>
          <WorkbenchChart
            class="spark"
            :option="item.option"
            :label="item.title + '近 14 天趋势，较昨日' + item.change"
          />
        </section>
      </div>

      <div class="activity">
        <section class="panel">
          <header>
            <h2>最近操作</h2>
            <RouterLink :to="{ name: 'OperationLogs' }">全部日志 <RightOutlined /></RouterLink>
          </header>
          <ul class="operations">
            <li v-for="log in RECENT_OPERATIONS" :key="log.time">
              <span class="operations__user"><i aria-hidden="true" />{{ log.user }}</span>
              <span class="operations__action">{{ log.prefix }}<b>「{{ log.target }}」</b>{{ log.suffix }}</span>
              <span class="operations__time">{{ log.time }}</span>
            </li>
          </ul>
        </section>
        <section class="panel">
          <h2>热门页面</h2>
          <ol class="ranking">
            <li v-for="(page, i) in metrics.ranking" :key="page.name">
              <RouterLink :to="{ name: page.name }">
                <RankingBadge v-if="i < 3" :rank="i + 1" />
                <span v-else class="ranking__index">{{ i + 1 }}</span>
                {{ page.title }}
                <span class="ranking__track"
                  ><i :style="{ width: (page.value / metrics.ranking[0].value) * 100 + '%' }"
                /></span>
                <b>{{ number(page.value) }}</b>
              </RouterLink>
            </li>
          </ol>
        </section>
      </div>
    </section>
  </BaseScrollbar>
</template>

<script setup lang="ts">
import { useColorMode } from '@/composables/useColorMode';

import { getChartTheme, getDeviceOption, getTrendOption, getIndicators } from './charts';
import { DAILY_STATS, RECENT_OPERATIONS, RESPONSE_TIME, getMetrics } from './metrics';
import EntryArtwork from './components/EntryArtwork.vue';
import RankingBadge from './components/RankingBadge.vue';
import ServerArtwork from './components/ServerArtwork.vue';
import WorkbenchChart from './components/WorkbenchChart.vue';

const periods = [7, 14, 30].map((value) => ({ value, label: '近 ' + value + ' 天' }));
const number = (value: number) => value.toLocaleString('zh-CN');
const { isDark } = useColorMode();
const chartTheme = computed(() => getChartTheme(isDark.value));
const indicators = computed(() => getIndicators(chartTheme.value));
const days = ref(14);
const metrics = computed(() => getMetrics(days.value));
const trend = computed(() => getTrendOption(metrics.value, chartTheme.value));
const distribution = computed(() => getDeviceOption(metrics.value.devices, chartTheme.value));
</script>

<style scoped lang="scss" src="./WorkbenchPage.scss"></style>
