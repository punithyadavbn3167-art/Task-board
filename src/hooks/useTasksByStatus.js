import { useMemo } from "react";

export const useTasksByStatus = (tasks, status) => {
  return useMemo(
    () => tasks.filter(task => task.status === status),
    [tasks, status]
  );
};
