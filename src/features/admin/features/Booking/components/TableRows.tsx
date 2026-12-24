import {useState} from "react";
import menuIcon from "/images/icons/DotsThreeOutlineVertical.png";
import type { BookingData } from "../../../../../storage/AdminConfig";
import RejectBookingPopUp from "./RejectBookingPopUp";
import ViewBookingInfoPopUp from "./ViewBookingInfoPopUp";
import { postRequstRejectClientBooking, postRequstRescheduleClientBooking, postRequstConfirmClientBooking } from "../api/Api"
function TableRows({ data, handleUpdatedBookingInfoWithBookingId }: { data: BookingData, handleUpdatedBookingInfoWithBookingId: (id: string, bookingData: BookingData)=> void }): React.ReactElement {
  const [renderActionBarMenu, setRenderActionBarMenu]= useState<boolean>(false);
  const [renderRejectionType, setRenderRejectionType]= useState<boolean>(false); 
  const [isRequstSent, setIsRequstSent]= useState<boolean>(false);
  const [isRescheduleEmail, setIsRescheduleEmail]= useState<boolean>(false);
  const [renderBookingPopUpInfo, setRenderBookingPopUpInfo]= useState<boolean>(false);
  //
  function postBookingRejectionRequst(reasonForRejectionIndex: number): void{
  if(isRequstSent) return alert("can't process you have an ungoing requst");
  if(reasonForRejectionIndex < 0) return alert("failed can't send without a rejection reason");  
  setIsRequstSent(true);  
    postRequstRejectClientBooking({bookingId: data._id, reasonForRejectionIndex})
    .then((res)=>{
      setIsRequstSent(false);
      alert(res.message);
      handleUpdatedBookingInfoWithBookingId(data._id, {...data, status: "Cancelled"});
      console.log(res);
    }).catch((err)=>{ setIsRequstSent(false); console.log(err); alert(`${err}`);});
  };
  //
  function postBookingRescheduleRequst(reasonForRejectionIndex: number): void{
    if(isRequstSent) return alert("can't process you have an ungoing requst");
    if(reasonForRejectionIndex < 0) return alert("failed can't send without a rejection reason");
    setIsRequstSent(true);
      postRequstRescheduleClientBooking({bookingId: data._id, reasonForRejectionIndex})
      .then((res)=>{
        setIsRequstSent(false);
        alert(res.message);
        handleUpdatedBookingInfoWithBookingId(data._id, {...data, status: "Cancelled"});
        console.log(res);
      }).catch((err)=>{ setIsRequstSent(false); console.log(err); alert(`${err}`)});
   };
   //
   function postBookingConfirmationRequst(){
    if(isRequstSent) return alert("can't process you have an ungoing requst");
      setIsRequstSent(true);
      postRequstConfirmClientBooking({bookingId: data._id})
      .then((res)=>{
        setIsRequstSent(false);
        alert(res.message);
        setRenderActionBarMenu(false);
        handleUpdatedBookingInfoWithBookingId(data._id, {...data, status: "Confirmed"});
        console.log(res);
      }).catch((err)=>{ setIsRequstSent(false); console.log(err); alert(`${err}`)});
   }
   return(
    <>
      <article className="w-full w-100 pointer min-h-[80px] max-h-[80px] grid grid-cols-[20%_25%_20%_12%_13%_10%]" onClick={()=> setRenderBookingPopUpInfo(!renderBookingPopUpInfo)}>
      {/**name/email */}
      <section className="pl-2.5 pr-2.5 pt-3.5 pb-3.5   border border-t-0 border-[#ebe8e8]  flex flex-col justify-start ">
        <h5 className="font-inter text-[16px] font-normal text-[#1C1C1E] line-clamp-1">
          {data.clientFullName}
        </h5>
        <h5 className="font-inter font-normal mt-auto text-[12px] line-clamp-1 text-[#A5A6A7]">
          {data.email}
        </h5>
      </section>
      {/**project type */}
      <section className="pl-2.5 pr-2.5 border border-l-0 border-t-0 border-[#ebe8e8]  flex justify-start items-center overflow-hidden">
        <h5 className="font-inter text-[16px] font-normal text-[#1C1C1E] line-clamp-1">
          {data.aboutProject}
        </h5>
      </section>
      {/**date */}
        <section className="pl-2.5 pr-2.5 border border-l-0 border-t-0 border-[#ebe8e8]  flex justify-start items-center">
        <h5 className="font-inter text-[16px] font-normal text-[#1C1C1E]">
          {new Date(data.date).toDateString()}
        </h5>
      </section>
      {/**time */}
      <section className="pl-2.5 pr-2.5 border border-l-0 border-t-0 border-[#ebe8e8]  flex justify-start items-center">
        <h5 className="font-inter text-[16px] font-normal text-[#1C1C1E]">
          {data.time}
        </h5>
      </section>
      {/**status */}
      <section className="pl-2.5 pr-2.5 border border-l-0 border-t-0 border-[#ebe8e8]  flex justify-start items-center">
        <span
          className="block w-fit pl-2.5 pr-2.5 pt-2 pb-2 rounded-[10px]"
          style={{
            backgroundColor:
              data.status === "Cancelled"
                ? "#FFF5F5"
                : data.status === "Confirmed"
                  ? "#E9FFEA"
                  : "#FFF9E5",
          }}
        >
          <h5
            className="font-inter text-[12px] font-medium "
            style={{
              color:
                data.status === "Cancelled"
                  ? "#C0392B"
                  : data.status === "Confirmed"
                    ? "#2BC035"
                    : "#D4AF37",
            }}
          >
            {data.status}
          </h5>
        </span>
      </section>
      {/**action */}
     <div className="pl-2.5 pr-2.5 border border-l-0 border-t-0 border-[#ebe8e8]  flex justify-center items-center relative">
      <section className="pl-2.5 pr-2.5 border border-l-0 border-t-0 border-[#ebe8e8]  flex justify-center items-center">
        <img className="w-[24px] h-[24px] pointer" onClick={(e)=>{ e.stopPropagation(); setRenderActionBarMenu(!renderActionBarMenu)}} src={menuIcon}></img>
      </section>
      {renderActionBarMenu && 
            <div className=" absolute z-10 w-[120px] h-fit bg-[#757575] mt-40 flex flex-col gap-[8px] items-center pl-6.25 pr-6.25 pt-3.25 pb-3.25 rounded-[10px] right-0">
               <button className="w-[100px] h-[34px] pl-[8px] pr-[8px] pt-[6px] pb-[6px] rounded-[30px] border-2 border-[#D9D9D9] transition-all hover:bg-[#8FC0B2]  flex justify-center items-center pointer"
                 onClick={()=>{
                   if(data.status != "Pending") return alert("Can't run process as booking is already validated"), setRenderActionBarMenu(false);
                   postBookingConfirmationRequst();
                 }}
                 style={{
                   cursor: isRequstSent ? "not-allowed" : "pointer"
                 }}
               > 
                <h5 className="font-inter font-normal text-[14px] text-[#FFFFFF] "
                >
                Confirm
                </h5>
               </button>
              <button className="w-[100px] h-[34px] pl-[8px] pr-[8px] pt-[6px] pb-[6px] rounded-[30px] border-2 border-[#D9D9D9] hover:bg-gray-400 transition-all  flex justify-center items-center pointer "
       onClick={()=>{
          if(data.status != "Pending") return alert("Can't run process as booking is already validated"), setRenderActionBarMenu(false);
          setIsRescheduleEmail(true); 
          setRenderRejectionType(!renderRejectionType); 
          setRenderActionBarMenu(false);
       }}
       style={{
          cursor: isRequstSent ? "not-allowed" : "pointer"
       }}
    >
    <h5 className="font-inter font-normal text-[14px] text-[#FFFFFF]">Reschedule</h5>
               </button> 
               <button className="w-[100px] h-[34px] pl-[8px] pr-[8px] pt-[6px] pb-[6px] rounded-[30px] border-2 border-[#F31    260] hover:border-[#f35e92e1] transition-all hover:bg-[#f35e92e1] bg-[#F31260] flex justify-center items-center pointer "        onClick={()=>{
            if(data.status != "Pending") return alert("Can't run process as booking is already validated"), setRenderActionBarMenu(false);
            setIsRescheduleEmail(false);
            setRenderRejectionType(!renderRejectionType);
            setRenderActionBarMenu(false);
         }}
         style={{
            cursor: isRequstSent ? "not-allowed" : "pointer"
         }}
     >
    <h5 className="font-inter font-normal text-[14px] text-[#FFFFFF]">Reject</h5>
        </button>      
        </div>
      }
      </div> 
    </article>
     {renderActionBarMenu && <div className="w-full h-screen fixed bodyMaxSizing bg-[#41404028] top-0 left-0 right-0"
     onClick={()=> setRenderActionBarMenu(!renderActionBarMenu)}
      ></div>
      }
       {renderRejectionType && <RejectBookingPopUp  closePopUp={setRenderRejectionType} postBookingRejectionRequst={postBookingRejectionRequst} postBookingRescheduleRequst={postBookingRescheduleRequst} isRescheduleEmail={isRescheduleEmail} />}
       {renderBookingPopUpInfo && <ViewBookingInfoPopUp closePopUp={setRenderBookingPopUpInfo} data={data} postBookingConfirmationRequst={postBookingConfirmationRequst} isRequstSent={isRequstSent} setIsRescheduleEmail={setIsRescheduleEmail} setRenderRejectionType={setRenderRejectionType} />}
    </>
  );
}
export default TableRows;
