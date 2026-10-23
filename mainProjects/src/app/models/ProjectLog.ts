export interface ProjectLog {
    projectId: number;
    name: string;
    billableHours: number;
    unbillableHours: number;
}

export interface EmployeeLog {
    employeeId: number;
    employeeName: string;
    billableHours: number;
    unbillableHours: number;
}

export interface TaskWorkLog {
    taskId:number;
    taskName: string;
    billableHours: number;
    unbillableHours: number;
}