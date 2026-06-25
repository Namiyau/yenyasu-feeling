import { create } from "zustand";
import type { UserScenario } from "../types";

interface ScenarioStore {
  scenario: UserScenario;
  setScenario: (next: Partial<UserScenario>) => void;
}

export const useScenarioStore = create<ScenarioStore>((set) => ({
  scenario: {
    startYear: 2010,
    endYear: 2025,
    industry: "all",
    startMonthlySalary: null,
    startSalaryCurrency: "JPY",
    annualRaiseRate: null,
  },

  setScenario: (next) =>
    set((state) => ({
      scenario: {
        ...state.scenario,
        ...next,
        industry: "all",
        startSalaryCurrency: "JPY",
      },
    })),
}));
