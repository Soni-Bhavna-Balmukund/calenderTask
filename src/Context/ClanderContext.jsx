import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const CalenderContext = createContext()

export const CalenderProvider = ({children}) =>{
    
    const [month,setMonth] = useState([])
    const [detail,setDetail] = useState()
    const fetchMonths = async()=>{
        try{
          
            const res = await axios.get('https://v1.realtormate.com/api/social_calendar/all_months')
            console.log('res', res.data)
            setMonth(res.data)
        }catch(error){
            console.log(error)
        }
    }

    const fetchMonthDetails = async(monthName)=>{
        try{
            const res = await axios.get(`https://v1.realtormate.com/api/social_calendar/get/${monthName}`)
            console.log('res mon', res.data)
            setDetail(res.data)
        }catch(error){
            console.log(error)
        }
    }

    useEffect(()=>{
        fetchMonths()
        // fetchMonthDetails()
    },[])
    
    return(
        <CalenderContext.Provider value={{fetchMonths,month,detail,fetchMonthDetails,setDetail}}>{children}</CalenderContext.Provider>
    )
}