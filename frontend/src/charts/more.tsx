/**
 * Security Donut Chart / Timeline Chart / Heatmap (UI 3.5)
 */
 import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { SecurityTooltip } from "./basic";
 import { colors, typography } from "../design-system/tokens";

type ChartDataItem = Record<string, number | string>;

/* --------------------------- Security Donut ------------------------------ */

const palette = [colors.accent, colors.severity.critical, colors.severity.high, colors.severity.medium, colors.severity.low, "#8B5CF6"];

export interface SecurityDonutChartProps {
  data: ChartDataItem[];
  nameKey: string;
  valueKey: string;
  height?: number;
  innerRadius?: number;
  outerRadius?: number;
}

export function SecurityDonutChart({ data, nameKey, valueKey, height = 200, innerRadius = 50, outerRadius = 80 }: SecurityDonutChartProps) {
  if (data.length === 0) {
    return (
      <div
        style={{
          height,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: `1px dashed ${colors.border}`,
          borderRadius: 8,
          color: colors.textMuted,
          fontSize: typography.size.sm,
        }}
      >
        Sem dados no período
      </div>
    );
  }
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Pie data={data} dataKey={valueKey} nameKey={nameKey} cx="50%" cy="50%" innerRadius={innerRadius} outerRadius={outerRadius} paddingAngle={2} stroke={colors.surface} strokeWidth={3}>
          {data.map((_d, i) => (
            <Cell key={i} fill={palette[i % palette.length]} />
          ))}
        </Pie>
        <Tooltip
          content={
            <SecurityTooltip
              valueFormatter={(v) => String(v)}
              labelFormatter={() => "Severidade"}
            />
          }
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
