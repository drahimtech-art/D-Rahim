import userIcon from "/images/icons/blueUser-icon.png"
import doubleQuotesUp from "/images/icons/doubleQuotes-up.png"
import doubleQuotesDown from "/images/icons/doubleQuotes-down.png"
import type { BookingData } from "../../../../../storage/AdminConfig";
function ViewBookingInfoPopUp({closePopUp, data, postBookingConfirmationRequst, isRequstSent, setIsRescheduleEmail, setRenderRejectionType }:{closePopUp: (state: boolean)=> void, data: BookingData, postBookingConfirmationRequst: ()=> void, isRequstSent: boolean, setIsRescheduleEmail: React.Dispatch<React.SetStateAction<boolean>>, setRenderRejectionType: React.Dispatch<React.SetStateAction<boolean>>}):React.ReactElement{ 

return (<div className="w-full h-screen fixed bodyMaxSizing bg-[#41404028] top-0 left-0 right-0 z-10" onClick={(e)=>{ e.stopPropagation(); closePopUp(false)}}>
  <div className="w-full h-full  flex justify-center items-center  ">
    <div className="flex flex-col gap-[42px] w-full max-w-[877px] h-[85%] max-h-[600px] overflow-hidden p-[50px] bg-[white] rounded-[50px] z-50 " onClick={(e)=> e.stopPropagation()}>
      <header className="w-full flex ">
        <h5 className="font-semibold text-[30px] font-inter">Project Overview</h5>
        <i className="fa fa-xmark ml-auto text-[28px] pointer" onClick={()=> closePopUp(false)}></i>
      </header>
      <section className="w-full flex items-center gap-[10px]">
       <div className="w-fit h-fit rounded-full ">
        <img className="w-fit h-fit rounded-full" src={userIcon} />
       </div>
        <div className="flex flex-col " >
          <h5 className="font-semibold text-[20px] ">{data.clientFullName}</h5>
          <h5 className="font-meduim text-[20px]">{data.email}</h5>
        </div>
      </section>
      <section className=" w-full h-fit flex flex-col ">
        <div className="w-fit h-fit -mb-2-">
          <img className="w-fit h-fit" src={doubleQuotesDown} />
        </div>
         <div className="w-full relative h-fit min-w-0 max-h-[100px] overflow-hidden flex pl-[70px] pr-[70px] ">
          <div className="w-full h-full overflow-y-auto"> 
            <p className="font-normal font-inter text-[16px] text-wrap text-gray-700 ">{data.aboutProject}</p>
          </div>   
        </div>
        <div className="w-fit h-fit ml-auto">
          <img className="w-fit h-fit" src={doubleQuotesUp} />
        </div>
      </section>
      <section className="w-full flex justify-center mt-auto ">
        <div className=" flex gap-[21px]">
          <button className=" w-[150px] h-[40px] p-[12px] rounded-[30px] bg-[#2BC035] border-2 border-[#D9D9D9] transition-all hover:bg-[#8FC0B2]  flex justify-center items-center pointer"
            onClick={()=>{
              if(data.status != "Pending") return alert("Can't run process as booking is already validated");
              postBookingConfirmationRequst();
              closePopUp(false);
            }}
             style={{
               cursor: isRequstSent ? "not-allowed" : "pointer"
             }}
         >
          <h5 className="font-inter font-normal text-[16px] text-[#FFFFFF] " >
            Confirm
          </h5>
         </button>
         <button className="w-[150px] h-[40px] p-[12px] rounded-[30px] border-2 border-[#D9D9D9] bg-gray-400 hover:bg-gray-300 transition-all  flex justify-center items-center pointer "
           onClick={()=>{
            if(data.status != "Pending") return alert("Can't run process as booking is already validated");
             setIsRescheduleEmail(true);
             closePopUp(false); 
             setRenderRejectionType(true);
           }}
            style={{
              cursor: isRequstSent ? "not-allowed" : "pointer"
            }}
        >
         <h5 className="font-inter font-normal text-[16px] text-[#FFFFFF]">Reschedule</h5>
        </button>
        <button className=" w-[150px] h-[40px] p-[12px] rounded-[30px] border-2 border-[#F31260] hover:border-[#f35e92e1] transition-all hover:bg-[#f35e92e1] bg-[#F31260] flex justify-center items-center pointer "       
          onClick={()=>{
           if(data.status != "Pending") return alert("Can't run process as booking is already validated");
            setIsRescheduleEmail(false);
            closePopUp(false); 
            setRenderRejectionType(true);
          }}
           style={{
             cursor: isRequstSent ? "not-allowed" : "pointer"
           }}
        >
         <h5 className="font-inter font-normal text-[16px] text-[#FFFFFF]">Reject</h5>
        </button>
       </div>
      </section>
    </div>
  </div>
</div>)
};
export default ViewBookingInfoPopUp;

