import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import Header from "../component/Header";
import Button from "../component/Button";
import { useSchedules } from "../contexts/ScheduleContext";
import "./Edit.css";

const Edit = () => {
  const { year, month, day } = useParams();
  const navigate = useNavigate();
  const { schedules, addSchedule, toggleDone, deleteSchedule } = useSchedules();
  
  const [newSchedule, setNewSchedule] = useState("");

  const goBack = () => {
    navigate(-1);
  };

  const dateKey = `${year}-${month}-${day}`;
  const currentSchedules = schedules[dateKey] || [];

  const handleSave = () => {
    if (!newSchedule.trim()) return;
    addSchedule(dateKey, newSchedule.trim());
    setNewSchedule("");
  };

  const handleCancel = () => {
    setNewSchedule("");
  };

  const handleToggle = (id) => {
    toggleDone(dateKey, id);
  };

  const handleDelete = (id) => {
    deleteSchedule(dateKey, id);
  };

  return (
    <div className="Edit">
      <Header
        title={`${year}년 ${month}월 ${day}일`}
        leftChild={<Button text={"< 뒤로"} onClick={goBack} />}
        rightChild={
          currentSchedules.length > 0 ? (
            <Button
              text={"전체완료"}
              type={"positive"}
              onClick={() => {
                currentSchedules
                  .filter(s => !s.isDone)
                  .forEach(s => handleToggle(s.id));
              }}
            />
          ) : null
        }
      />

      {/* 새 스케줄 작성 섹션 */}
      <div className="new-schedule-section">
        <h2 className="section-title">새 스케줄 작성</h2>
        
        <div className="input-container">
          <textarea
            className="schedule-input"
            placeholder="오늘 해야할 일을 작성하세요..."
            value={newSchedule}
            onChange={(e) => setNewSchedule(e.target.value)}
            rows={4}
          />
        </div>

        <div className="button-container">
          <Button
            text="취소"
            type="default"
            onClick={handleCancel}
          />
          <Button
            text="작성완료"
            type="positive"
            onClick={handleSave}
          />
        </div>
      </div>

      {/* 기존 스케줄 섹션 */}
      <div className="existing-schedule-section">
        <h2 className="section-title">기존 스케줄</h2>
        
        {currentSchedules.length === 0 ? (
          <div className="no-schedule">
            <p>등록된 스케줄이 없습니다.</p>
          </div>
        ) : (
          <div className="schedule-list">
            {currentSchedules.map((schedule) => (
              <div 
                key={schedule.id} 
                className={`schedule-item ${schedule.isDone ? "completed" : "pending"}`}
              >
                <div className="schedule-content">
                  <input
                    type="checkbox"
                    checked={schedule.isDone}
                    onChange={() => handleToggle(schedule.id)}
                    className="schedule-checkbox"
                  />
                  <span className="schedule-text">
                    {schedule.content}
                  </span>
                </div>
                <Button
                  text="삭제"
                  type="negative"
                  onClick={() => handleDelete(schedule.id)}
                  size="small"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Edit;