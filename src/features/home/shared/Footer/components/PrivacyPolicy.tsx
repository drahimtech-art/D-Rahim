import { createPortal } from "react-dom"
import { useEffect } from "react"
function PrivacyPolicy({closePopUp}:{closePopUp: (state: boolean)=> void}): React.ReactElement{
//
  useEffect(()=>{
   document.body.style.overflow="hidden";
   return ()=>{
     document.body.style.overflow="";
   }

  }, []);


  return createPortal(<article className="w-full h-screen fixed bodyMaxSizing bg-[#41404028] top-0 left-0 right-0 z-100"
            onClick={()=>{ closePopUp(false);}}      
      >
     <div className="w-full h-full flex justify-center items-center">
       <div className="max-w-450 max-h-[1586.620px] w-[90%] h-[99%]">
         <div className=" w-full h-full relative  overflow-hidden pl-[150px] pt-12  pr-[150px] rounded-[16px] bg-white   "
             >
              <div className=" overflow-y-scroll  min-w-full h-full scroll-container pr-5 ">
                <div className="flex w-full justify-end pointer ">
                  <div className="">
                    <span className="w-fit h-fit pt-4 pb-1 pl-0.5 pr-0.5 bg-[#ece8e833] rounded-full"
                        onClick={()=>{ closePopUp(false);}}
                     >
                        <i className="fa fa-xmark text-[2rem]  pointer"></i>
                      </span>
                      <span className="absolute -ml-12 mt-5 opacity-0 hover:opacity-100 transition-all"
                        onClick={()=>{ closePopUp(false);}}
                      >
                        <h5 className="text-[20px] mt-2 font-inter">Close</h5>
                      </span>
                    </div>
                  </div>
                </div>
           </div>
         </div>
      </div>
   </article>, 
  document.body)
  };

export default PrivacyPolicy;
