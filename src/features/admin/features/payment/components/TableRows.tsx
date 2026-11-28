import menuIcon from "/images/icons/DotsThreeOutlineVertical.png";
import { postUpdateOneInvoicePaymentStatusWithId } from "../api/Api";
import { useState } from "react";
function TableRows({
  statusType,
  invoiceYear,
  invoiceIndex,
  clientName,
  clientEmail,
  serviceType,
  amount,
  date,
  invoiceId,
  handleUpdatedPaymentInvoiceStatusWithInvoiceId,
}: {
  statusType: "Pending" | "Confirmed" | "Failed";
  invoiceYear: string;
  invoiceIndex: number;
  clientName: string;
  clientEmail: string;
  serviceType: string;
  amount: number;
  date: string;
  invoiceId: string;
  handleUpdatedPaymentInvoiceStatusWithInvoiceId: (
    invoiceId: string,
    status: "Pending" | "Confirmed" | "Failed",
  ) => void;
}): React.ReactElement {
  const [renderActionBar, setRenderActionBar] = useState<boolean>(false);
  const [isRequstSent, setIsRequstSent] = useState<boolean>(false);
  //
  function handleUpdatePaymentInvoiceStatus(
    status: "Pending" | "Confirmed" | "Failed",
    invoiceId: string,
  ) {
    if (
      !window.confirm(
        `Update ${invoiceYear}-${
          invoiceIndex >= 10
            ? invoiceIndex >= 100
              ? invoiceIndex
              : `0${invoiceIndex}`
            : `00${invoiceIndex}`
        } status to: ${status}`,
      )
    )
      return;
    setIsRequstSent(true);
    postUpdateOneInvoicePaymentStatusWithId({ status, invoiceId })
      .then((res) => {
        console.log(res);
        alert(res.message);
        setIsRequstSent(false);
        handleUpdatedPaymentInvoiceStatusWithInvoiceId(invoiceId, status);
      })
      .catch((err) => {
        console.error(err);
        setIsRequstSent(false);
      });
  }
  return (
    <>
      <article className="w-full min-h-[80px] max-h-[80px] grid grid-cols-[15%_17%_20%_17%_12%_12%_7%]">
        {/**invoice */}
        <section className="pl-2.5 pr-2.5    border border-t-0 border-[#ebe8e8]  flex justify-start items-center ">
          <h5 className="font-inter text-[16px] font-normal text-[#1C1C1E] line-clamp-1">
            {invoiceYear}-
            {invoiceIndex >= 10
              ? invoiceIndex >= 100
                ? invoiceIndex
                : `0${invoiceIndex}`
              : `00${invoiceIndex}`}
          </h5>
        </section>
        {/**name/email */}
        <section className="pl-2.5 pr-2.5 pt-3.5 pb-3.5 border border-l-0 border-t-0 border-[#ebe8e8] flex flex-col justify-start">
          <h5 className="font-inter text-[16px] font-normal text-[#1C1C1E] line-clamp-1">
            {clientName}
          </h5>
          <h5 className="font-inter font-normal mt-auto text-[12px] line-clamp-1 text-[#A5A6A7]">
            {clientEmail}
          </h5>
        </section>
        {/**project type */}
        <section className="pl-2.5 pr-2.5 border border-l-0 border-t-0 border-[#ebe8e8]  flex justify-start items-center">
          <h5 className="font-inter text-[16px] font-normal text-[#1C1C1E]">
            {serviceType}
          </h5>
        </section>
        {/**amount */}
        <section className="pl-2.5 pr-2.5 border border-l-0 border-t-0 border-[#ebe8e8]  flex justify-start items-center">
          <h5 className="font-inter text-[16px] font-normal text-[#1C1C1E]">
            N{amount.toLocaleString()}
          </h5>
        </section>
        {/**date */}
        <section className="pl-2.5 pr-2.5 border border-l-0 border-t-0 border-[#ebe8e8]  flex justify-start items-center">
          <h5 className="font-inter text-[16px] font-normal text-[#1C1C1E]">
            {date
              .split(" ")
              .map((e, i) => {
                if (i !== 0) return e;
              })
              .join(" ")}
          </h5>
        </section>
        {/**status */}
        <section className="pl-2.5 pr-2.5 border border-l-0 border-t-0 border-[#ebe8e8]  flex justify-start items-center">
          <span
            className="block w-fit pl-2.5 pr-2.5 pt-2 pb-2 rounded-[10px]"
            style={{
              backgroundColor:
                statusType === "Failed"
                  ? "#FFF5F5"
                  : statusType === "Confirmed"
                    ? "#E9FFEA"
                    : "#FFF9E5",
            }}
          >
            <h5
              className="font-inter text-[12px] font-medium "
              style={{
                color:
                  statusType === "Failed"
                    ? "#C0392B"
                    : statusType === "Confirmed"
                      ? "#2BC035"
                      : "#D4AF37",
              }}
            >
              {statusType}
            </h5>
          </span>
        </section>
        {/**action */}
        <div className="pl-2.5 pr-2.5 border border-l-0 border-t-0 border-[#ebe8e8]  flex justify-center items-center relative">
          <img
            className="w-[24px] h-[24px] pointer "
            onClick={() => setRenderActionBar(!renderActionBar)}
            src={menuIcon}
          ></img>
          {renderActionBar && (
            <div className=" absolute z-50 w-[100px] h-fit bg-[#757575] mt-40 flex flex-col gap-[8px] items-center pl-6.25 pr-6.25 pt-3.25 pb-3.25 rounded-[10px] right-0">
              <button
                className="w-[80px] h-[34px] pl-[8px] pr-[8px] pt-[6px] pb-[6px] rounded-[30px] border-2 border-[#D9D9D9] transition-all hover:bg-[#8FC0B2] flex justify-center items-center pointer "
                style={{
                  cursor: isRequstSent ? "not-allowed" : "pointer",
                }}
                onClick={() => {
                  if (isRequstSent) return alert("You have an ungoing requst!");
                  setRenderActionBar(false);
                  if (serviceType !== "Confirmed") {
                    setIsRequstSent(true);
                    handleUpdatePaymentInvoiceStatus("Confirmed", invoiceId);
                  }
                }}
              >
                <h5 className="font-inter font-normal text-[14px] text-[#FFFFFF]">
                  Confirm
                </h5>
              </button>
              <button
                className="w-[80px] h-[34px] pl-[8px] pr-[8px] pt-[6px] pb-[6px] rounded-[30px] border-2 border-[#F31260] hover:border-[#f35e92e1] transition-all hover:bg-[#f35e92e1] bg-[#F31260] flex justify-center items-center pointer "
                style={{
                  cursor: isRequstSent ? "not-allowed" : "pointer",
                }}
                onClick={() => {
                  if (isRequstSent) return alert("You have an ungoing requst!");
                  setRenderActionBar(false);
                  if (serviceType !== "Failed") {
                    setIsRequstSent(true);
                    handleUpdatePaymentInvoiceStatus("Failed", invoiceId);
                  }
                }}
              >
                <h5 className="font-inter font-normal text-[14px] text-[#FFFFFF]">
                  Cancel
                </h5>
              </button>
            </div>
          )}
        </div>
      </article>
      {renderActionBar && (
        <div
          className="w-full h-screen fixed bodyMaxSizing bg-[#41404028] top-0 left-0 right-0"
          onClick={() => setRenderActionBar(!renderActionBar)}
        ></div>
      )}
    </>
  );
}
export default TableRows;
