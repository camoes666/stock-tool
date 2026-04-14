import type { Metadata } from "next";

import { SimulatorPage } from "@/components/simulator-page";

export const metadata: Metadata = {
  title: "물타기/불타기 시뮬레이터 | Stock Tool",
  description:
    "현재 평단가와 수량, 추가 매수 가격을 입력해 평균단가와 손익 변화를 즉시 확인하세요.",
};

export default function UpdownPage() {
  return <SimulatorPage />;
}
