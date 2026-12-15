import jobInquiresIcon from "/images/icons/BriefcaseLight_icon.png";
function Alert({newBookingCount, inactivePortfolioCount, failedEmailCount, pendingPaymentsCount}:{newBookingCount: number, inactivePortfolioCount: number, failedEmailCount: number, pendingPaymentsCount: number}) {
  return (
    <section className="w-full h-full bg-[#FFFFFF] rounded-[20px] p-4">
      <article className="w-full h-full ">
        {/**head */}
        <section className="w-full h-fit p-2  flex">
          <h5 className="font-medium text-[16px] font-inter">
            Needs Your Attention
          </h5>
        </section>
        {/**alert data body */}
        <section className="grid grid-rows-3 mt-3.75 gap-[15px] w-full">
          {/**alert data card */}
          <div className="flex gap-2 items-center w-full border-b-2 border-[#eeeded] pb-2">
            <img className="w-[24px] h-[24px]" src={jobInquiresIcon}></img>
            <h5 className="font-medium font-inter text-[16px]">
              {newBookingCount} new booking requst
           </h5>
          </div>
          {/**alert data card */}
          <div className="flex gap-2 items-center w-full border-b-2 border-[#eeeded] pb-2">
            <img className="w-[24px] h-[24px]" src={jobInquiresIcon}></img>
            <h5 className="font-medium font-inter text-[16px]">
              {inactivePortfolioCount} inActive portfolio
          </h5>
          </div>
          {/**alert data card */}
          <div className="flex gap-2 items-center w-full border-b-2 border-[#eeeded] pb-2">
            <img className="w-[24px] h-[24px]" src={jobInquiresIcon}></img>
            <h5 className="font-medium font-inter text-[16px]">
              {failedEmailCount} failed email response
            </h5>
          </div>
          {/**alert data card */}
          <div className="flex gap-2 items-center w-full border-b-2 border-[#eeeded] pb-2">
            <img className="w-[24px] h-[24px]" src={jobInquiresIcon}></img>
            <h5 className="font-medium font-inter text-[16px]">
              {pendingPaymentsCount} pending payments
            </h5>
          </div>
        </section>
      </article>
    </section>
  );
}
export default Alert;
