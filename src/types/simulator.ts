export type StrategyType = "average-down" | "pyramid-up";

export type SimulatorInputs = {
  avgPrice: string;
  quantity: string;
  currentPrice: string;
  addPrice: string;
  addQuantity: string;
  feeRate: string;
  includeFees: boolean;
  strategy: StrategyType;
};

export type ParsedInputs = {
  avgPrice: number;
  quantity: number;
  currentPrice: number;
  addPrice: number;
  addQuantity: number;
  feeRate: number;
  includeFees: boolean;
  strategy: StrategyType;
};

export type SimulationResult = {
  existingCost: number;
  additionalCost: number;
  totalFees: number;
  newTotalCost: number;
  newTotalQuantity: number;
  newAveragePrice: number;
  marketValue: number;
  profitLoss: number;
  returnRate: number;
  breakevenMove: number;
  previousProfitLoss: number;
  previousReturnRate: number;
  averagePriceChange: number;
  riskExposureChange: number;
};
