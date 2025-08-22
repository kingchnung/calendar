import Body from "../component/Body";
import Header from "../component/Header";
import Button from "../component/Button";
import { useState } from "react";



const Main =()=>{
    

    const [pivotDate, setPivotDate] = useState(new Date());
    const headerTitle = `${pivotDate.getFullYear()}년 ${pivotDate.getMonth()+1}월`;
    const onIcMonth=()=>{
        setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth()+1, 1));
    };
    const onDcMonth=()=>{
        setPivotDate(new Date(pivotDate.getFullYear(),pivotDate.getMonth()-1, 1));
    };

    return(
        <div className="Main">
            <Header 
            title={headerTitle}
            leftChild={<Button text={"<"} onClick={onDcMonth} /> }
            rightChild={<Button text={">"} onClick={onIcMonth}/>}
            />
            
            <Body pivotDate={pivotDate} />
        </div>
    );
}

export default Main;