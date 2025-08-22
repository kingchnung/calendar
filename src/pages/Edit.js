import {useParams, useNavigate } from "react-router-dom";
import Header from "../component/Header";
import Button from "../component/Button";
import Editor from "../component/Editor";
import { useSchedules, ScheduleContext } from "../contexts/ScheduleContext";


const Edit =()=>{
    const {year, month, day} =useParams();
    const navigate = useNavigate();
    const { schedules, addschedule, toggleDone }= useSchedules();

    const goBack=()=>{
        navigate(-1);
    }

    const dateKey=`${year}-${month}-${day}`;
    const currentSchedules = schedules[dateKey] || [];

    const handleSave = (content)=>{
        addschedule(dateKey, content);
        //navigate("/");
    };

    const handleDone = (id)=>{
        toggleDone(dateKey, id);
        //navigate("/");
    }

    return(
        <div className="Edit">
              <Header
                title={`${year}년 ${month}월 ${day}일`} 일 일정등록
                leftChild={<Button text={"<"}  onClick={goBack}/> }
                rightChild={
                currentSchedules.length > 0 ?(
                    <Button 
                    text={"완료"} 
                    type={"positive"} 
                    onClick={()=>{
                        if(currentSchedules.length >0){
                            handleDone(currentSchedules[0].id);
                        }}}
                    />
                 ): null
                }
                />
                    
        <Editor onSubmit={handleSave} />

        <div className="mt-4">
            <h3 className="font-bold">기존스케쥴</h3>
            <ul>
                {currentSchedules.map((s)=>(
                    <li key={s.id} className={`mt-1 ${s.isDone ? "line-through text-gray-500" : ""}`}>
                       - {s.content}
                    </li> 
                ))}
            </ul>
        </div>

        </div>

    );

};

export default Edit;