import { ParsedInputs, SimulationResult } from "@/types/simulator";

export function parseNumber(value: string) {
  const normalized = value.trim().replaceAll(",", "");

  if (!normalized) return NaN;

  return Number(normalized);
}

export function validateParsedInputs(values: ParsedInputs) {
  const required: Array<[keyof Pick<ParsedInputs, "avgPrice" | "quantity" | "currentPrice" | "addPrice" | "addQuantity">, string]> = [
    ["avgPrice", "현재 평균단가를 입력해 주세요."],
    ["quantity", "현재 보유 수량을 입력해 주세요."],
    ["currentPrice", "현재가를 입력해 주세요."],
    ["addPrice", "추가 매수 가격을 입력해 주세요."],
    ["addQuantity", "추가 매수 수량을 입력해 주세요."],
  ];

  for (const [key, message] of required) {
    const value = values[key];

    if (!Number.isFinite(value) || value <= 0) {
      return message;
    }
  }

  if (values.includeFees && (!Number.isFinite(values.feeRate) || values.feeRate < 0)) {
    return "수수료율은 0 이상의 숫자로 입력해 주세요.";
  }

  return null;
}

export function calculateSimulation(values: ParsedInputs): SimulationResult {
  const existingCost = values.avgPrice * values.quantity;
  const rawAdditionalCost = values.addPrice * values.addQuantity;
  const totalFees = values.includeFees ? (existingCost + rawAdditionalCost) * (values.feeRate / 100) : 0;
  const newTotalCost = existingCost + rawAdditionalCost + totalFees;
  const newTotalQuantity = values.quantity + values.addQuantity;
  const newAveragePrice = newTotalCost / newTotalQuantity;
  const marketValue = values.currentPrice * newTotalQuantity;
  const profitLoss = marketValue - newTotalCost;
  const returnRate = (profitLoss / newTotalCost) * 100;
  const breakevenMove = ((newAveragePrice - values.currentPrice) / values.currentPrice) * 100;
  const previousProfitLoss = values.currentPrice * values.quantity - existingCost;
  const previousReturnRate = (previousProfitLoss / existingCost) * 100;
  const averagePriceChange = ((newAveragePrice - values.avgPrice) / values.avgPrice) * 100;
  const riskExposureChange = ((newTotalCost - existingCost) / existingCost) * 100;

  return {
    existingCost,
    additionalCost: rawAdditionalCost,
    totalFees,
    newTotalCost,
    newTotalQuantity,
    newAveragePrice,
    marketValue,
    profitLoss,
    returnRate,
    breakevenMove,
    previousProfitLoss,
    previousReturnRate,
    averagePriceChange,
    riskExposureChange,
  };
}
