import { useState, useEffect, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Button from "./Button";
import { useSchedules } from "../contexts/ScheduleContext";

const Editor = () => {
  const navigate = useNavigate();
  const { year, month, day, id } = useParams(); // URL params
  const dateKey = `${year}-${month}-${day}`;

  const { schedules, addSchedule, updateSchedule, toggleDone } = useSchedules();

  // 기존 데이터 가져오기 (수정용)
  const initialData = id
    ? schedules[dateKey]?.find(s => s.id === Number(id))
    : null;

  const [state, setState] = useState({
    content: "",
    isDone: false
  });

  // 초기 데이터 세팅
  useEffect(() => {
    if (initialData) setState(initialData);
  }, [initialData]);

  const handleChangeContent = (e) => {
    setState({ ...state, content: e.target.value });
  };

  const handleSubmit = () => {
    if (!state.content) return;

    if (id) {
      updateSchedule(dateKey, Number(id), state);
    } else {
      addSchedule(dateKey, state.content);
    }
    navigate(-1); // 메인 화면으로 돌아가기
  };

  const handleToggleDone = () => {
    if (id) {
      toggleDone(dateKey, Number(id));
      setState({ ...state, isDone: !state.isDone });
    }
  };

  const handleCancel = () => navigate(-1);

  return (
    <div className="Editor">
      <div className="editor_section">
        <h2>{id ? "스케줄 수정" : "새 스케줄 작성"}</h2>
      </div>

      <div className="input_wrapper">
        <textarea
          placeholder="오늘 해야할 일을 작성하세요."
          value={state.content}
          onChange={handleChangeContent}
        />
      </div>

      {id && (
        <div className="editor_section">
          <label>
            <input
              type="checkbox"
              checked={state.isDone}
              onChange={handleToggleDone}
            />
            완료
          </label>
        </div>
      )}

      <div className="editor_section bottom_section">
        <Button text={"취소"} onClick={handleCancel} />
        <Button text={"작성완료"} type={"positive"} onClick={handleSubmit} />
      </div>
    </div>
  );
};

export default Editor;
