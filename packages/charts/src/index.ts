import { BarChart, LineChart, PieChart } from 'echarts/charts';
import { GridComponent, MarkPointComponent, TooltipComponent } from 'echarts/components';
import { graphic, init, use } from 'echarts/core';
import { CanvasRenderer } from 'echarts/renderers';

import type { BarSeriesOption, LineSeriesOption, PieSeriesOption } from 'echarts/charts';
import type { GridComponentOption, MarkPointComponentOption, TooltipComponentOption } from 'echarts/components';
import type { ComposeOption } from 'echarts/core';

use([CanvasRenderer, BarChart, LineChart, PieChart, GridComponent, MarkPointComponent, TooltipComponent]);

/**
 * 仅暴露已注册的图表与组件选项，业务配置由调用方维护。
 */
export type ChartOption = ComposeOption<
  | BarSeriesOption
  | LineSeriesOption
  | PieSeriesOption
  | GridComponentOption
  | MarkPointComponentOption
  | TooltipComponentOption
>;

export { init as initChart, graphic };
