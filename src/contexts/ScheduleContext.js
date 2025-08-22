import { createContext, useContext, useState } from "react";

const ScheduleContext = createContext();

const ScheduleProvider = ({ children }) => {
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

  // 스케줄 업데이트 (수정용)
  const updateSchedule = (dateKey, id, updatedSchedule) => {
    setSchedules((prev) => {
      return {
        ...prev,
        [dateKey]: prev[dateKey].map((s) =>
          s.id === id ? { ...s, ...updatedSchedule } : s
        ),
      };
    });
  };

  // 완료 상태 토글
  const toggleDone = (dateKey, id) => {
    setSchedules((prev) => {
      return {
        ...prev,
        [dateKey]: prev[dateKey].map((s) =>
          s.id === id ? { ...s, isDone: !s.isDone } : s
        ),
      };
    });
  };

  // 스케줄 삭제
  const deleteSchedule = (dateKey, id) => {
    setSchedules((prev) => {
      return {
        ...prev,
        [dateKey]: prev[dateKey].filter((s) => s.id !== id),
      };
    });
  };

  return (
    <ScheduleContext.Provider 
      value={{ 
        schedules, 
        addSchedule, 
        updateSchedule,
        toggleDone, 
        deleteSchedule 
      }}
    >
      {children}
    </ScheduleContext.Provider>
  );
};

// 커스텀 훅
const useSchedules = () => {
  const context = useContext(ScheduleContext);
  if (!context) {
    throw new Error('useSchedules must be used within a ScheduleProvider');
  }
  return context;
};

export { ScheduleProvider, useSchedules };