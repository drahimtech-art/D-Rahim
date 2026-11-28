import walletIcon from "/images/icons/Wallet.png";
import usersThreeIcon from "/images/icons/UsersThree1.png";
import eyeIcon from "/images/icons/Eye.png";
import refreashIcon from "/images/icons/ArrowClockwise.png";
import { AdminConfigApi } from "../../../../../storage/AdminConfig";
import { useState, useEffect } from "react";
function TopContent({
  liveVistors,
  newUsers,
  pageViewed,
  bouncedBackUsers,
  returningUsers,
  totalRevenueAmount,
}: {
  liveVistors: number;
  newUsers: number;
  pageViewed: number;
  bouncedBackUsers: number;
  returningUsers: number;
  totalRevenueAmount: number;
}) {
  const adminConfigApi = AdminConfigApi();
  const { filterDateRangeText } = adminConfigApi;
  const [filterDateText, setFilterDateText] = useState<string>("");
  useEffect(() => {
    setFilterDateText(filterDateRangeText.split(",")[0]);
  }, [filterDateRangeText]);
  console.log(newUsers, returningUsers);
  function getTensHundredAndThousandCaracter(amount: number): string {
    if (`${amount}`.length > 0 && `${amount}`.length < 4)
      return `${amount.toLocaleString().split(",")[0]}H`;
    if (`${amount}`.length > 3 && `${amount}`.length < 7)
      return `${amount.toLocaleString().split(",")[0]}K`;
    if (`${amount}`.length > 6 && `${amount}`.length < 8)
      return `${amount.toLocaleString().split(",")[0]}M`;
    if (`${amount}`.length > 8)
      return `${amount.toLocaleString().split(",")[0]}B`;
    return `${amount}`;
  }
  return (
    <article className="w-full h-fit grid grid-cols-4 gap-[29px]">
      {/**content */}
      <section className="flex flex-col   w-full h-[100px] pl-5 pr-5 p-3.5 bg-[#FFFFFF] rounded-[14px]">
        <span>
          <h5 className="font-inter font-medium text-[12px] text-[#1C1C1E]">
            Revenue
          </h5>
        </span>
        <span className="flex w-full items-center gap-3.25">
          <h5 className="font-inter font-semibold text-[#004A3C] text-[24px]">
            N
            {totalRevenueAmount === 0
              ? "0.00"
              : getTensHundredAndThousandCaracter(totalRevenueAmount)}
          </h5>
          <img className="w-[24px] h-[24px]" src={walletIcon}></img>
        </span>
        <h5 className="font-inter text-[11px] font-normal">{filterDateText}</h5>
      </section>
      {/**content */}
      <section className="flex flex-col   w-full h-[100px] pl-5 pr-5 p-3.5 bg-[#FFFFFF] rounded-[14px]">
        <span>
          <h5 className="font-inter font-medium text-[12px] text-[#1C1C1E]">
            Live Visitors
          </h5>
        </span>
        <span className="flex w-full items-center gap-3.25">
          <h5 className="font-inter font-semibold text-[#004A3C] text-[24px]">
            {liveVistors}
          </h5>
          <img className="w-[24px] h-[24px]" src={usersThreeIcon}></img>
        </span>
        <h5 className="font-inter text-[11px] font-normal">{filterDateText}</h5>
      </section>
      {/**content */}
      <section className="flex flex-col   w-full h-[100px] pl-5 pr-5 p-3.5 bg-[#FFFFFF] rounded-[14px]">
        <span>
          <h5 className="font-inter font-medium text-[12px] text-[#1C1C1E]">
            Page view
          </h5>
        </span>
        <span className="flex w-full items-center gap-3.25">
          <h5 className="font-inter font-semibold text-[#004A3C] text-[24px]">
            {pageViewed}
          </h5>
          <img className="w-[24px] h-[24px]" src={eyeIcon}></img>
        </span>
        <h5 className="font-inter text-[11px] font-normal">{filterDateText}</h5>
      </section>
      {/**content */}
      <section className="flex flex-col   w-full h-[100px] pl-5 pr-5 p-3.5 bg-[#FFFFFF] rounded-[14px]">
        <span>
          <h5 className="font-inter font-medium text-[12px] text-[#1C1C1E]">
            Bounce rate
          </h5>
        </span>
        <span className="flex w-full items-center gap-3.25">
          <h5 className="font-inter font-semibold text-[#004A3C] text-[24px]">
            {bouncedBackUsers}
          </h5>
          <img className="w-[24px] h-[24px]" src={refreashIcon}></img>
        </span>
        <h5 className="font-inter text-[11px] font-normal">{filterDateText}</h5>
      </section>
    </article>
  );
}

export default TopContent;
