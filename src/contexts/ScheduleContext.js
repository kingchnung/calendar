import { createContext, useContext, useState } from "react";

const ScheduleContext = createContext();

const ScheduleProvider= ({ children }) => {
  const [schedules, setSchedules] = useState({});

  // 새 스케줄 추가
  const addSchedule = (dateKey, content) => {
    setSchedules((prev) => {
      const current = prev[dateKey] || [];
      const newSchedule = {
        id: Date.now(),
        content,
        isDone: false,
      };
      return { ...prev, [dateKey]: [...current, newSchedule] };
    });
  };

  // 완료 처리 (isDone = true)
  const toggleDone = (dateKey, id) => {
    setSchedules((prev) => {
      return {
        ...prev,
        [dateKey]: prev[dateKey].map((s) =>
          s.id === id ? { ...s, isDone: true } : s
        ),
      };
    });
  };

  return (
    <ScheduleContext.Provider value={{ schedules, addSchedule, toggleDone }}>
      {children}
    </ScheduleContext.Provider>
  );
}

// 커스텀 훅
const useSchedules = () => {
  return useContext(ScheduleContext);
};

export { ScheduleProvider, useSchedules };