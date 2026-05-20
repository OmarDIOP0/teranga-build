import type { ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface KpiBadge {
  type: "up" | "down" | "warning" | "neutral";
  text: string;
}

interface KpiCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: ReactNode;
  iconBg: string;
  iconColor: string;
  badge?: KpiBadge;
  progress?: number;
}

const badgeStyles: Record<KpiBadge["type"], string> = {
  up: "bg-success-50 text-success-600 dark:bg-success-500/10 dark:text-success-400",
  down: "bg-error-50 text-error-600 dark:bg-error-500/10 dark:text-error-400",
  warning: "bg-warning-50 text-warning-600 dark:bg-warning-500/10 dark:text-warning-400",
  neutral: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
};

export default function KpiCard({
  title,
  value,
  subtitle,
  icon,
  iconBg,
  iconColor,
  badge,
  progress,
}: KpiCardProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${iconBg}`}>
        <span className={iconColor}>{icon}</span>
      </div>

      <div className="mt-5">
        <span className="text-sm text-gray-500 dark:text-gray-400">{title}</span>

        <div className="flex items-end justify-between mt-2 gap-2">
          <div className="min-w-0">
            <h4 className="text-2xl font-bold text-gray-800 dark:text-white/90 truncate">
              {value}
            </h4>
            {subtitle && (
              <span className="text-xs font-medium text-gray-400 dark:text-gray-500">
                {subtitle}
              </span>
            )}
          </div>

          {badge && (
            <span
              className={`inline-flex flex-shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${badgeStyles[badge.type]}`}
            >
              {badge.type === "up" && <TrendingUp size={12} />}
              {badge.type === "down" && <TrendingDown size={12} />}
              {badge.text}
            </span>
          )}
        </div>

        {progress !== undefined && (
          <div className="mt-3">
            <div className="relative h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                className="absolute left-0 top-0 h-full rounded-full bg-success-500 transition-all duration-500"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
