import './Body.css';
import { useNavigate } from "react-router-dom";

import { useSchedules } from "../contexts/ScheduleContext";


const Body = ({ pivotDate }) => {
    const navigate = useNavigate();
    const { schedules } = useSchedules();

    const year = pivotDate.getFullYear();
    const month = pivotDate.getMonth();

    // 해당 달 총 일수
    const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
    const totalDays = getDaysInMonth(year, month);

    // 1일의 요일
    const firstDay = new Date(year, month, 1).getDay();

    // 달력 날짜 배열 만들기
    const days = [];

    for (let i = 0; i < firstDay; i++) {
        days.push(<div key={`empty-${i}`} className="day_empty"></div>);
    }

    for (let d = 1; d <= totalDays; d++) {
        const dateKey = `${year}-${month + 1}-${d}`;
        const daySchedules = schedules[dateKey] || [];

        days.push(
            <div
                key={d}
                className="date-cell"
                onClick={() => handleClick(d)}
            >
                <span>{d}</span>
                <div className="dots">
                    {daySchedules.map(s => (
                        <span
                            key={s.id}
                            className={`dot ${s.isDone ? 'done' : 'pending'}`}
                        ></span>
                    ))}
                </div>
            </div>
        );
    }

    // 7일 단위로 맞추기
    while (days.length % 7 !== 0) {
        days.push(<div key={`empty-end-${days.length}`} className="day_empty"></div>);
    }

    // 클릭 시 Edit 페이지로 이동
    const handleClick = (day) => {
        if (day) {
            navigate(`/edit/${year}/${month + 1}/${day}`);
        }
    };

    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    return (
        <div>
            <div className="week-row">
                {weekdays.map(day => (
                    <div key={day} className="week-day">{day}</div>
                ))}
            </div>

            <div className='date-grid'>
                {days}
            </div>
        </div>
    );
};

export default Body;
