"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Calculator,
  CircleAlert,
  Gauge,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

import { calculateSimulation, parseNumber, validateParsedInputs } from "@/lib/calculations";
import { formatCurrency, formatNumber, formatPercent, formatSignedCurrency } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { ParsedInputs, SimulatorInputs } from "@/types/simulator";

const sampleValues: SimulatorInputs = {
  avgPrice: "78,500",
  quantity: "14",
  currentPrice: "71,200",
  addPrice: "68,000",
  addQuantity: "10",
  feeRate: "0.15",
  includeFees: true,
  strategy: "average-down",
};

const initialValues: SimulatorInputs = {
  avgPrice: "",
  quantity: "",
  currentPrice: "",
  addPrice: "",
  addQuantity: "",
  feeRate: "0.15",
  includeFees: false,
  strategy: "average-down",
};

const metricThemes = [
  "from-sky-500/18 via-blue-500/10 to-cyan-400/10 border-sky-200/70",
  "from-violet-500/18 via-fuchsia-500/10 to-pink-400/10 border-violet-200/70",
  "from-amber-400/18 via-orange-400/10 to-rose-300/10 border-orange-200/70",
  "from-emerald-400/18 via-teal-400/10 to-cyan-300/10 border-emerald-200/70",
  "from-rose-400/18 via-pink-400/10 to-orange-300/10 border-rose-200/70",
  "from-indigo-500/18 via-blue-500/10 to-purple-400/10 border-indigo-200/70",
];

function parseInputs(values: SimulatorInputs): ParsedInputs {
  return {
    avgPrice: parseNumber(values.avgPrice),
    quantity: parseNumber(values.quantity),
    currentPrice: parseNumber(values.currentPrice),
    addPrice: parseNumber(values.addPrice),
    addQuantity: parseNumber(values.addQuantity),
    feeRate: parseNumber(values.feeRate || "0"),
    includeFees: values.includeFees,
    strategy: values.strategy,
  };
}

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-700">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{description}</p>
    </div>
  );
}

function MetricCard({
  label,
  value,
  hint,
  tone = "default",
  colorClass,
}: {
  label: string;
  value: string;
  hint: string;
  tone?: "default" | "success" | "danger";
  colorClass: string;
}) {
  return (
    <Card className={cn("mesh-card border bg-gradient-to-br p-5", colorClass)}>
      <div className="absolute right-4 top-4 h-14 w-14 rounded-full bg-white/40 blur-2xl" />
      <p className="relative text-sm font-medium text-slate-600">{label}</p>
      <p
        className={cn("mt-3 text-2xl font-semibold tracking-tight text-slate-950", {
          "text-emerald-700": tone === "success",
          "text-rose-700": tone === "danger",
        })}
      >
        {value}
      </p>
      <p className="relative mt-2 text-sm leading-6 text-slate-600">{hint}</p>
    </Card>
  );
}

export function SimulatorPage() {
  const [values, setValues] = useState<SimulatorInputs>(sampleValues);
  const parsed = useMemo(() => parseInputs(values), [values]);
  const error = useMemo(() => validateParsedInputs(parsed), [parsed]);
  const result = useMemo(() => (error ? null : calculateSimulation(parsed)), [error, parsed]);

  const insights = useMemo(() => {
    if (!result) return [];

    const messages = [];

    if (parsed.addPrice < parsed.currentPrice) {
      messages.push("현재가보다 낮은 가격에 추가 매수해 평균단가를 낮추는 흐름입니다.");
    } else {
      messages.push("현재가보다 높은 가격에 비중을 늘리는 불타기 성격의 진입입니다.");
    }

    if (result.riskExposureChange > 30) {
      messages.push("총 투입 금액이 크게 늘어 포지션 변동성 노출도 함께 커질 수 있습니다.");
    } else {
      messages.push("추가 매수 규모가 과도하지 않아 포지션 확대 폭은 비교적 완만합니다.");
    }

    if (result.breakevenMove <= 0) {
      messages.push("현재가가 새 평균단가 위에 있어 손익분기점은 이미 통과한 상태입니다.");
    } else {
      messages.push("손익분기점까지 필요한 반등 폭을 함께 확인해 진입 여유를 판단해 보세요.");
    }

    return messages;
  }, [parsed.addPrice, parsed.currentPrice, result]);

  return (
    <main className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.18),_transparent_38%),radial-gradient(circle_at_75%_18%,_rgba(236,72,153,0.14),_transparent_28%)]" />
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <section className="glass-panel mesh-card rounded-[36px] border-white/60 px-6 py-10 shadow-soft sm:px-8 lg:px-12 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-200 bg-gradient-to-r from-fuchsia-50 to-sky-50 px-4 py-2 text-sm font-medium text-indigo-700">
                <Sparkles className="h-4 w-4" />
                차분한 투자 판단을 위한 평균단가 시뮬레이터
              </div>
              <h1 className="mt-6 max-w-3xl bg-gradient-to-r from-slate-950 via-indigo-800 to-fuchsia-700 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl lg:text-6xl">
                추가 매수 전, 내 평단과 리스크를 먼저 확인하세요.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                물타기와 불타기 전략을 감이 아니라 숫자로 비교해 볼 수 있는 단일 페이지 투자 도구입니다.
                입력과 동시에 평균단가, 평가손익, 손익분기점 변화를 부드럽게 확인할 수 있습니다.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  { item: "즉시 계산", color: "from-sky-500/15 to-cyan-400/15 border-sky-200 text-sky-800" },
                  { item: "전/후 비교 중심", color: "from-violet-500/15 to-fuchsia-400/15 border-violet-200 text-violet-800" },
                  { item: "모바일 최적화", color: "from-emerald-500/15 to-teal-400/15 border-emerald-200 text-emerald-800" },
                ].map(({ item, color }) => (
                  <div
                    key={item}
                    className={cn("rounded-full border bg-gradient-to-r px-4 py-2 text-sm font-medium", color)}
                  >
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#simulator">
                  <Button className="min-w-36 bg-gradient-to-r from-indigo-600 via-blue-600 to-fuchsia-600 hover:from-indigo-500 hover:via-blue-500 hover:to-fuchsia-500">
                    바로 계산하기
                  </Button>
                </a>
                <Button className="min-w-36 border-0 bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 hover:from-amber-300 hover:to-orange-300" variant="secondary" onClick={() => setValues(sampleValues)}>
                  샘플 값 불러오기
                </Button>
              </div>
            </div>

            <Card className="mesh-card border-0 bg-[linear-gradient(135deg,#312e81_0%,#1d4ed8_40%,#0f766e_100%)] p-6 text-white sm:p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-white/15 p-3">
                  <Gauge className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-300">Quick Snapshot</p>
                  <p className="text-lg font-semibold">한 화면 요약</p>
                </div>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/20 to-white/5 p-5">
                  <p className="text-sm text-slate-300">예상 새 평균단가</p>
                  <p className="mt-2 text-2xl font-semibold">
                    {result ? formatCurrency(result.newAveragePrice) : "계산 대기 중"}
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-fuchsia-300/20 to-white/5 p-5">
                  <p className="text-sm text-slate-300">현재가 기준 손익</p>
                  <p className="mt-2 text-2xl font-semibold">
                    {result ? formatSignedCurrency(result.profitLoss) : "입력 후 확인"}
                  </p>
                </div>
              </div>
              <div className="mt-6 rounded-3xl border border-white/15 bg-gradient-to-r from-white/10 to-white/5 p-5">
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <ShieldCheck className="h-4 w-4" />
                  해석은 차분하게, 표현은 명확하게
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-200">
                  이 도구는 전략 판단을 보조하는 계산기이며 투자 조언을 제공하지 않습니다. 숫자의 변화 폭과
                  포지션 확대 정도를 함께 보도록 설계했습니다.
                </p>
              </div>
            </Card>
          </div>
        </section>

        <section id="simulator" className="mt-16">
          <SectionTitle
            eyebrow="Simulator"
            title="입력과 동시에 결과가 정리되는 메인 패널"
            description="현재 보유 상태와 추가 매수 계획을 입력하면, 새 평균단가와 손익 구조가 즉시 갱신됩니다."
          />

          <div className="mt-8 grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
            <Card className="mesh-card border-white/70 bg-gradient-to-br from-white/90 via-white/80 to-indigo-50/70 p-6 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">입력 패널</p>
                  <h3 className="mt-1 text-2xl font-semibold text-slate-950">현재 포지션 입력</h3>
                </div>
                <Button variant="ghost" onClick={() => setValues(initialValues)}>
                  초기화
                </Button>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  ["avgPrice", "현재 평균단가", "예: 78500"],
                  ["quantity", "현재 보유 수량", "예: 14"],
                  ["currentPrice", "현재가", "예: 71200"],
                  ["addPrice", "추가 매수 가격", "예: 68000"],
                  ["addQuantity", "추가 매수 수량", "예: 10"],
                ].map(([key, label, placeholder]) => (
                  <label key={key} className={key === "addQuantity" ? "sm:col-span-2" : ""}>
                    <span className="mb-2 block text-sm font-medium text-slate-700">{label}</span>
                    <Input
                      inputMode="decimal"
                      placeholder={placeholder}
                      value={values[key as keyof SimulatorInputs] as string}
                      onChange={(event) =>
                        setValues((previous) => ({
                          ...previous,
                          [key]: event.target.value,
                        }))
                      }
                    />
                  </label>
                ))}
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="mb-2 block text-sm font-medium text-slate-700">투자 유형</p>
                  <div className="grid grid-cols-2 gap-2 rounded-2xl bg-gradient-to-r from-violet-100 to-sky-100 p-1">
                    {[
                      { value: "average-down", label: "물타기" },
                      { value: "pyramid-up", label: "불타기" },
                    ].map((item) => (
                      <button
                        key={item.value}
                        type="button"
                        className={cn(
                          "rounded-[18px] px-4 py-3 text-sm font-semibold transition",
                          values.strategy === item.value
                            ? "bg-white text-slate-950 shadow-sm"
                            : "text-slate-600",
                        )}
                        onClick={() =>
                          setValues((previous) => ({
                            ...previous,
                            strategy: item.value as SimulatorInputs["strategy"],
                          }))
                        }
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700" htmlFor="feeRate">
                      수수료율
                    </label>
                    <label className="flex items-center gap-2 text-sm text-slate-600">
                      <input
                        checked={values.includeFees}
                        className="h-4 w-4 rounded border-slate-300 text-blue-600"
                        onChange={(event) =>
                          setValues((previous) => ({
                            ...previous,
                            includeFees: event.target.checked,
                          }))
                        }
                        type="checkbox"
                      />
                      수수료 포함
                    </label>
                  </div>
                  <Input
                    id="feeRate"
                    inputMode="decimal"
                    placeholder="예: 0.15"
                    value={values.feeRate}
                    onChange={(event) =>
                      setValues((previous) => ({
                        ...previous,
                        feeRate: event.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              <div className="mt-6 rounded-[24px] border border-indigo-100 bg-gradient-to-r from-indigo-50/90 via-sky-50/80 to-fuchsia-50/80 p-4">
                {error ? (
                  <div className="flex items-start gap-3 text-sm text-amber-700">
                    <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                    <p>{error}</p>
                  </div>
                ) : (
                  <div className="flex items-start gap-3 text-sm text-slate-600">
                    <Calculator className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                    <p>계산 버튼 없이 입력 즉시 평균단가와 손익 변화가 반영됩니다.</p>
                  </div>
                )}
              </div>
            </Card>

            <div className="grid gap-6">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <MetricCard
                  colorClass={metricThemes[0]}
                  label="변경 후 평균단가"
                  value={result ? formatCurrency(result.newAveragePrice) : "계산 대기 중"}
                  hint={
                    result
                      ? `기존 대비 ${formatPercent(result.averagePriceChange)}`
                      : "값을 입력하면 즉시 계산됩니다."
                  }
                />
                <MetricCard
                  colorClass={metricThemes[1]}
                  label="총 보유 수량"
                  value={result ? `${formatNumber(result.newTotalQuantity)}주` : "-"}
                  hint="기존 보유 수량과 추가 매수 수량의 합입니다."
                />
                <MetricCard
                  colorClass={metricThemes[2]}
                  label="총 매입금액"
                  value={result ? formatCurrency(result.newTotalCost) : "-"}
                  hint={result ? `수수료 ${formatCurrency(result.totalFees)} 반영` : "수수료 옵션 선택 가능"}
                />
                <MetricCard
                  colorClass={metricThemes[3]}
                  label="현재가 기준 평가금액"
                  value={result ? formatCurrency(result.marketValue) : "-"}
                  hint="현재가 기준 전체 보유 금액입니다."
                />
                <MetricCard
                  colorClass={metricThemes[4]}
                  label="현재가 기준 평가손익"
                  tone={result ? (result.profitLoss >= 0 ? "success" : "danger") : "default"}
                  value={result ? formatSignedCurrency(result.profitLoss) : "-"}
                  hint={result ? `수익률 ${formatPercent(result.returnRate)}` : "손익률도 함께 계산됩니다."}
                />
                <MetricCard
                  colorClass={metricThemes[5]}
                  label="손익분기점까지 필요한 상승률"
                  tone={result ? (result.breakevenMove <= 0 ? "success" : "default") : "default"}
                  value={result ? formatPercent(result.breakevenMove) : "-"}
                  hint="현재가 기준으로 얼마나 더 움직여야 하는지 보여줍니다."
                />
              </div>

              <Card className="mesh-card border-white/70 bg-gradient-to-br from-white/92 via-white/84 to-fuchsia-50/70 p-6 sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-500">전/후 비교</p>
                    <h3 className="mt-1 text-2xl font-semibold text-slate-950">핵심 변화 한눈에 보기</h3>
                  </div>
                  <div className="rounded-full bg-gradient-to-r from-indigo-100 to-fuchsia-100 px-3 py-1 text-sm font-medium text-indigo-800">
                    {values.strategy === "average-down" ? "물타기 시나리오" : "불타기 시나리오"}
                  </div>
                </div>
                <div className="mt-6 grid gap-4 lg:grid-cols-2">
                  <div className="rounded-[24px] border border-sky-100 bg-gradient-to-br from-sky-50 to-cyan-50 p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-slate-600">평균단가 변화</p>
                      {result && result.newAveragePrice <= parsed.avgPrice ? (
                        <ArrowDownRight className="h-4 w-4 text-emerald-600" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4 text-rose-600" />
                      )}
                    </div>
                    <div className="mt-4 space-y-3">
                      <div>
                        <div className="mb-1 flex items-center justify-between text-sm text-slate-500">
                          <span>기존</span>
                          <span>{result ? formatCurrency(parsed.avgPrice) : "-"}</span>
                        </div>
                        <div className="h-3 rounded-full bg-white/80">
                          <motion.div
                            className="h-3 rounded-full bg-slate-400"
                            initial={false}
                            animate={{ width: result ? "72%" : "0%" }}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 flex items-center justify-between text-sm text-slate-500">
                          <span>추가 매수 후</span>
                          <span>{result ? formatCurrency(result.newAveragePrice) : "-"}</span>
                        </div>
                        <div className="h-3 rounded-full bg-white/80">
                          <motion.div
                            className="h-3 rounded-full bg-blue-600"
                            initial={false}
                            animate={{
                              width: result
                                ? `${Math.max(14, Math.min(100, (result.newAveragePrice / Math.max(parsed.avgPrice, result.newAveragePrice)) * 100))}%`
                                : "0%",
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-rose-100 bg-gradient-to-br from-rose-50 to-orange-50 p-5">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-slate-600">손익 구조 변화</p>
                      <span className="text-sm text-slate-500">현재가 기준</span>
                    </div>
                    <div className="mt-5 grid gap-3">
                      <div className="flex items-center justify-between rounded-2xl bg-white/90 p-4">
                        <span className="text-sm text-slate-500">추가 전</span>
                        <span className="text-base font-semibold text-slate-900">
                          {result ? formatSignedCurrency(result.previousProfitLoss) : "-"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-2xl bg-white/90 p-4">
                        <span className="text-sm text-slate-500">추가 후</span>
                        <span className="text-base font-semibold text-slate-900">
                          {result ? formatSignedCurrency(result.profitLoss) : "-"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-rose-500 to-fuchsia-600 p-4 text-white">
                        <span className="text-sm text-slate-300">포지션 리스크 변화</span>
                        <span className="text-base font-semibold">
                          {result ? formatPercent(result.riskExposureChange) : "-"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section className="mt-16 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Card className="mesh-card border-white/70 bg-gradient-to-br from-white/90 via-white/84 to-emerald-50/70 p-6 sm:p-7">
            <SectionTitle
              eyebrow="Insight"
              title="해석은 짧고 중립적으로"
              description="숫자와 함께 볼 만한 포인트만 담았습니다. 투자 판단을 단정하지 않고, 변화 방향을 요약해 줍니다."
            />
            <div className="mt-6 space-y-3">
              {(insights.length > 0 ? insights : ["값을 입력하면 이 영역에 전략별 해석이 표시됩니다."]).map((item) => (
                <div key={item} className="rounded-[24px] border border-emerald-100 bg-gradient-to-r from-white/90 to-emerald-50 p-4 text-sm leading-7 text-slate-600">
                  {item}
                </div>
              ))}
            </div>
          </Card>

          <Card className="mesh-card border-white/70 bg-gradient-to-br from-white/92 via-white/86 to-violet-50/80 p-6 sm:p-7">
            <SectionTitle
              eyebrow="FAQ"
              title="사용 전에 자주 보는 질문"
              description="도구의 의미와 한계를 짧게 정리했습니다."
            />
            <Accordion className="mt-6" collapsible type="single">
              <AccordionItem className="border-b border-slate-200" value="item-1">
                <AccordionTrigger>물타기란?</AccordionTrigger>
                <AccordionContent>
                  현재 보유 평균단가보다 낮은 가격대에서 추가 매수해 평균단가를 낮추는 접근입니다.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem className="border-b border-slate-200" value="item-2">
                <AccordionTrigger>불타기란?</AccordionTrigger>
                <AccordionContent>
                  이미 오른 흐름에서 비중을 더 실어 수익 추세를 확대하려는 접근입니다. 평균단가는 올라갈 수 있습니다.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem className="border-b border-slate-200" value="item-3">
                <AccordionTrigger>평균단가는 어떻게 계산되나요?</AccordionTrigger>
                <AccordionContent>
                  기존 매입금액과 추가 매수 금액을 합한 뒤, 총 수량으로 나누어 계산합니다. 수수료 옵션이 켜져 있으면 총 매입금액에 함께 반영합니다.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem className="border-b border-slate-200" value="item-4">
                <AccordionTrigger>언제 유용한가요?</AccordionTrigger>
                <AccordionContent>
                  추가 진입 전 평균단가 변화, 손익분기점 거리, 총 투입 규모를 빠르게 비교하고 싶을 때 유용합니다.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger>이 도구의 한계는 무엇인가요?</AccordionTrigger>
                <AccordionContent>
                  세금, 슬리피지, 분할 체결, 향후 가격 흐름은 반영하지 않습니다. 실제 매매 판단은 별도의 검토가 필요합니다.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>
        </section>

        <footer className="mt-16 rounded-[32px] border border-white/70 bg-gradient-to-r from-white/80 via-indigo-50/70 to-fuchsia-50/70 px-6 py-6 text-sm text-slate-500 shadow-soft sm:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p>이 페이지는 투자 판단 보조용 시뮬레이터이며, 특정 종목에 대한 매수·매도 조언을 제공하지 않습니다.</p>
            <div className="flex flex-wrap gap-4">
              <a href="#" className="hover:text-slate-900">
                개인정보처리방침
              </a>
              <a href="#" className="hover:text-slate-900">
                문의
              </a>
              <a href="#" className="hover:text-slate-900">
                다른 계산 도구 준비 중
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
