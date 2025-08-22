import './Body.css';
import { useNavigate } from "react-router-dom";
import { useSchedules } from "../contexts/ScheduleContext";

const Body = ({ pivotDate }) => {
    const navigate = useNavigate();
    const { schedules } = useSchedules();

    const year = pivotDate.getFullYear();
    const month = pivotDate.getMonth();

    // 해당 달 총 일수
    const getDaysInMonth 
    = (year, month) => new Date(year, month + 1, 0).getDate();
    const totalDays = getDaysInMonth(year, month);

    // 1일의 요일
    const firstDay = new Date(year, month, 1).getDay();

    // 달력 날짜 배열 만들기
    const days = [];

    // 빈 칸 추가 (이전 달)
    for (let i = 0; i < firstDay; i++) {
        days.push(null);
    }

    // 실제 날짜 추가
    for (let d = 1; d <= totalDays; d++) {
        days.push(d);
    }

    // 7일 단위로 맞추기 (다음 달)
    while (days.length % 7 !== 0) {
        days.push(null);
    }

    // 클릭 시 Edit 페이지로 이동
    const handleClick = (day) => {
        if (day) {
            navigate(`/edit/${year}/${month + 1}/${day}`);
        }
    };

    const weekdays = ["일", "월", "화", "수", "목", "금", "토"];

    return (
        <div className="Body">
            {/* 요일 헤더 */}
            <div className="week-row">
                {weekdays.map(day => (
                    <div key={day} className="week-day">
                        {day}
                    </div>
                ))}
            </div>

            {/* 날짜 그리드 */}
            <div className='date-grid'>
                {days.map((day, idx) => {
                    if (!day) {
                        return <div key={idx} className='date-cell empty'></div>;
                    }

                    const dateKey = `${year}-${month + 1}-${day}`;
                    const daySchedules = schedules[dateKey] || [];
                    const completedCount = daySchedules.filter(s => s.isDone).length;
                    const totalCount = daySchedules.length;

                    return (
                        <div
                            key={idx}
                            className='date-cell'
                            onClick={() => handleClick(day)}
                        >
                            <div className='day-number'>{day}</div>

                            {/* 스케줄 미리보기 */}
                            {daySchedules.length > 0 && (
                                <div className='schedule-preview'>
                                    {daySchedules.slice(0, 2).map((s) => (
                                        <div 
                                            key={s.id} 
                                            className={`schedule-item ${s.isDone ? "done" : "pending"}`}
                                        >
                                            {s.content.length > 8 ? 
                                                `${s.content.substring(0, 8)}...` : 
                                                s.content
                                            }
                                        </div>
                                    ))}
                                    {daySchedules.length > 2 && (
                                        <div className="schedule-more">
                                            +{daySchedules.length - 2} more
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* 완료 상태 표시 */}
                            {totalCount > 0 && (
                                <div className='completion-indicator'>
                                    <span className={`completion-text ${
                                        completedCount === totalCount ? 'all-done' : ''
                                    }`}>
                                        {completedCount}/{totalCount}
                                    </span>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Body;