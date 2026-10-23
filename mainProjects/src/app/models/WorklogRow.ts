export interface WorklogRow {
  workLogID: number;
  projectName: string;
  taskTitle: string;
  details: string;
  hours: number;
  isUnbillable: boolean;
}

export interface WorklogSummary {
  workLogs: WorklogRow[];
  billableTotal: number;
  unbillableTotal: number;
}