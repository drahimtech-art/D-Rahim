import arrowDownIcon from "/images/icons/iconamoon_arrow-down-2-duotone.png";
import {useState} from "react"
function RejectBookingPopUp({closePopUp, postBookingRejectionRequst, postBookingRescheduleRequst, isRescheduleEmail}:{closePopUp: (state:boolean)=> void, postBookingRejectionRequst:(reasonForRejectionIndex: number)=> void,  postBookingRescheduleRequst: (reasonForRejectionIndex: number)=> void,  isRescheduleEmail: boolean}):React.ReactElement{

const [renderRejectionType, setRenderRejectionType]= useState<boolean>(false);
const [rejectionTypeText, setRejectionTypeText]=useState<string | undefined>(undefined);
const [rejectionIndex, setRejectionIndex]= useState<number>(-1);
return (
  <div className="w-full h-screen fixed bodyMaxSizing bg-[#41404028] top-0 left-0 right-0 z-10" onClick={(e)=>{ e.stopPropagation(); closePopUp(false)}}>
  <div className="w-full h-full  flex justify-center  pt-[40px]  "> 
    <div className="flex flex-col w-full max-w-[600px] h-fit  pl-[35px] pr-[35px] pt-[50px] pb-[50px] bg-[white] rounded-[28px] z-50 " onClick={(e)=> e.stopPropagation()}>
      <h5 className="font-semibold font-inter text-[20px] ">Choose Reason For {isRescheduleEmail ? "Reschedule" : "Decline"} </h5>
      <section className="w-full flex flex-col gap-1 relative">    
       <button className="w-full pointer h-[40px] border p-3 border-button-bgGreen  rounded-[12px] flex items-center"
            onClick={()=>setRenderRejectionType(!renderRejectionType)}
       >
        <h5 className="text-[#3C3C43] font-inter text-[16px] font-medium">
          { rejectionTypeText ? rejectionTypeText : "Select your reason"}
        </h5>
        <span className="w-fit  ml-auto">
         {!renderRejectionType ? (
           <img className="w-[24px] h-[24px] " src={arrowDownIcon} />
            ) : (
           <img className="w-[24px] h-[24px] rotate-180"
             src={arrowDownIcon}
           />
          )}
         </span>
       </button>
       {renderRejectionType && (
         <article className="w-full flex flex-col absolute z-10 border border-[#56D566] bg-[#FFFFFF]  rounded-[12px] mt-[41px]">
           <section className="w-full h-[50px] p-3.25 transition-all line-clamp-1 hover:bg-[#11AC76] pointer rounded-t-[12px]"
              onClick={() => {
                 setRejectionTypeText("Scheduling conflict");
                 setRenderRejectionType(false);
                 setRejectionIndex(0);
              }}
           >
             <h5 className="font-inter font-medium text-[16px]">
                Scheduling conflict
             </h5>
           </section>
           <section className="w-full h-[50px] p-3.25 transition-all hover:bg-[#11AC76] pointer"
              onClick={() => {
                 setRejectionTypeText("Unavailable team member");
                 setRenderRejectionType(false);
                 setRejectionIndex(1);
              }}
           >
             <h5 className="font-inter font-medium line-clamp-1 text-[16px]">
                Unavailable team member
             </h5>
           </section>
           <section className="w-full h-[50px] p-3.25 transition-all hover:bg-[#11AC76] pointer"
              onClick={() => {
                 setRejectionTypeText("Technical difficulties");
                 setRenderRejectionType(false);
                 setRejectionIndex(2);
              }}
           >
             <h5 className="font-inter font-medium line-clamp-1 text-[16px]">
                Technical difficulties
             </h5>
           </section>
           <section className="w-full h-[50px] p-3.25 transition-all hover:bg-[#11AC76] pointer"
              onClick={() => {
                 setRejectionTypeText("Fully booked");
                 setRenderRejectionType(false);
                 setRejectionIndex(3);
              }}
           >
            <h5 className="font-inter font-medium line-clamp-1 text-[16px]">
               Fully booked
            </h5>
          </section>
          <section className="w-full h-[50px] p-3.25 transition-all hover:bg-[#11AC76] pointer"
             onClick={() => {
                setRejectionTypeText("Public holiday");
                setRenderRejectionType(false);
                setRejectionIndex(4);
             }}
          >
           <h5 className="font-inter font-medium line-clamp-1 text-[16px]">
              Public holiday
           </h5>
         </section>
         <section className="w-full h-[50px] p-3.25 transition-all hover:bg-[#11AC76] rounded-b-[12px] pointer"
             onClick={() => {
                setRejectionTypeText("Other");
                setRenderRejectionType(false);
                setRejectionIndex(5);
             }}
         >
           <h5 className="font-inter font-medium line-clamp-1 text-[16px]">
              Other
           </h5>
         </section>
         </article>
        )}
     </section>
      <div className="flex w-full justify-end mt-[25px]">
        <button className="pointer flex w-37.5 gap-2 pl-2 bg-button-bgGreen border-button-bgGreen  pr-2 pt-1.5 pb-1.5 text-[#FFFFFF] justify-center items-center border  rounded-[30px]"       
         onClick={()=>{ 
            if(rejectionIndex < 0) return alert("failed can't send without a rejection reason");
            if(isRescheduleEmail) return  postBookingRescheduleRequst(rejectionIndex), closePopUp(false);
            postBookingRejectionRequst(rejectionIndex);
            closePopUp(false);
         }} 
         >
          <h5 className="font-inter font-normal text-[16px]">Process</h5>
        </button>           
      </div>
    </div>
  </div> 
</div>
)
};
export default RejectBookingPopUp;
