import TableRows from "./TableRows";
import { useEffect, useState } from "react";
import type { ServicePaymentList } from "../../../../../storage/AdminConfig";
function List({
  servicePaymentList,
  setServicePaymentList,
  setConstServicePaymentList,
  setGlobalServicePaymentList,
}: {
  servicePaymentList: ServicePaymentList[];
  setServicePaymentList: React.Dispatch<
    React.SetStateAction<ServicePaymentList[]>
  >;
  setConstServicePaymentList: React.Dispatch<
    React.SetStateAction<ServicePaymentList[]>
  >;
  setGlobalServicePaymentList: React.Dispatch<
    React.SetStateAction<ServicePaymentList[]>
  >;
}): React.ReactElement {
  const [limitList, setLimitList] = useState<ServicePaymentList[]>([]);
  const [startIndexList, setStartIndexList] = useState<number>(0);
  const [endIndexList, setEndIndexList] = useState<number>(0);
  //
  useEffect(() => {
    const limitedListToFiveIndexData = [];
    let startingIndex = 0;
    if (servicePaymentList.length > 0) {
      for (let i = 0; i < servicePaymentList.length; i++) {
        if (startingIndex === 5) break;
        startingIndex += 1;
        limitedListToFiveIndexData.push(servicePaymentList[i]);
      }
      setStartIndexList(1);
      setEndIndexList(limitedListToFiveIndexData.length);
    } else {
      setStartIndexList(0);
      setEndIndexList(0);
    }
    (() => {
      setLimitList(limitedListToFiveIndexData);
    })();
  }, [servicePaymentList.length]);
  //
  function handleMoveToNextListIndex() {
    if (endIndexList >= servicePaymentList.length) return;
    let newEndIndex = endIndexList;
    const limitedListToFiveIndexData = [];
    for (let i = endIndexList; i < servicePaymentList.length; i++) {
      if (i === endIndexList + 5) break;
      newEndIndex += 1;
      limitedListToFiveIndexData.push(servicePaymentList[i]);
    }
    setStartIndexList(endIndexList);
    setEndIndexList(newEndIndex);
    setLimitList(limitedListToFiveIndexData);
  }
  function handleMoveToPrevListIndex() {
    if (startIndexList - 4 < 0) return;
    const limitedListToFiveIndexData = [];
    const endIndex = startIndexList - 1;
    let startIndex = startIndexList;
    for (let i = endIndex; i > endIndex - 5; i--) {
      startIndex -= 1;
      limitedListToFiveIndexData.push(servicePaymentList[i]);
    }
    setStartIndexList(startIndex ? startIndex : 1);
    setEndIndexList(endIndex + 1);
    setLimitList(limitedListToFiveIndexData.reverse());
  }

  function handleUpdatedPaymentInvoiceStatusWithInvoiceId(
    invoiceId: string,
    status: "Pending" | "Confirmed" | "Failed",
  ) {
    setConstServicePaymentList((prevsList) => {
      const list = prevsList.map((e) => {
        if (e._id != invoiceId) {
          return e;
        } else {
          return { ...e, paymentStatus: status };
        }
      });
      return [...list];
    });
    setServicePaymentList((prevsList) => {
      const list = prevsList.map((e) => {
        if (e._id != invoiceId) {
          return e;
        } else {
          return { ...e, paymentStatus: status };
        }
      });
      return [...list];
    });
    setLimitList((prevsList) => {
      const list = prevsList.map((e) => {
        if (e._id != invoiceId) {
          return e;
        } else {
          return { ...e, paymentStatus: status };
        }
      });
      return [...list];
    });
    setGlobalServicePaymentList((prevsList) => {
      const list = prevsList.map((e) => {
        if (e._id != invoiceId) {
          return e;
        } else {
          return { ...e, paymentStatus: status };
        }
      });
      return [...list];
    });
  }

  return (
    <article className="w-full h-full bg-white">
      <section className="w-full h-15 border border-[#ebe8e8] bg-[#F5F5F5] grid grid-cols-[15%_17%_20%_17%_12%_12%_7%] ">
        <span className="pl-2.5 pr-2.5 border-r border-[#ebe8e8] flex justify-start items-center">
          <h5 className="font-inter font-normal text-[14px] text-[#A5A6A7]">
            Invoice
          </h5>
        </span>
        <span className="pl-2.5 pr-2.5 border-r border-[#ebe8e8] flex justify-start items-center">
          <h5 className="font-inter font-normal text-[14px] text-[#A5A6A7]">
            Name/Email
          </h5>
        </span>
        <span className="pl-2.5 pr-2.5 border-r border-[#ebe8e8] flex justify-start items-center">
          <h5 className="font-inter font-normal text-[14px] text-[#A5A6A7]">
            Project Type
          </h5>
        </span>
        <span className="pl-2.5 pr-2.5 border-r border-[#ebe8e8] flex justify-start items-center">
          <h5 className="font-inter font-normal text-[14px] text-[#A5A6A7]">
            Amount
          </h5>
        </span>
        <span className="pl-2.5 pr-2.5 border-r border-[#ebe8e8] flex justify-start items-center">
          <h5 className="font-inter font-normal text-[14px] text-[#A5A6A7]">
            Date
          </h5>
        </span>
        <span className="pl-2.5 pr-2.5 border-r border-[#ebe8e8] flex justify-start items-center">
          <h5 className="font-inter font-normal text-[14px] text-[#A5A6A7]">
            Status
          </h5>
        </span>
        <span className="pl-2.5 pr-2.5  flex justify-start items-center">
          <h5 className="font-inter font-normal text-[14px] text-[#A5A6A7]">
            Action
          </h5>
        </span>
      </section>
      <section className="w-full h-[400px] ">
        <div className="w-full h-full  flex flex-col">
          {limitList.map((e, i) => {
            return (
              <TableRows
                invoiceYear={e.invoiceYear}
                invoiceIndex={e.invoiceIndex}
                clientName={e.clientName}
                clientEmail={e.clientEmail}
                serviceType={e.serviceType}
                amount={e.amount}
                date={e.date}
                statusType={e.paymentStatus}
                invoiceId={e._id}
                handleUpdatedPaymentInvoiceStatusWithInvoiceId={
                  handleUpdatedPaymentInvoiceStatusWithInvoiceId
                }
                key={`table-row-key-${i}`}
              />
            );
          })}
        </div>
      </section>
      <section className="w-full h-[72px] pl-2.5 pr-2.5 flex items-center">
        <span className="p-2.5 mr-auto">
          <h5 className="font-inter font-normal text-[16px]">
            Showing {startIndexList} to {endIndexList} of{" "}
            {servicePaymentList.length} results
          </h5>
        </span>
        <span className="w-fit h-full flex items-center gap-3">
          <i
            className="fa fa-angle-left pointer"
            onClick={handleMoveToPrevListIndex}
          ></i>
          <span className="w-fit h-full flex items-center gap-1">
            <span className="w-7.5 h-7.5 flex justify-center items-center  border border-[#F5F5F5] rounded-xl">
              <h5 className="font-inter font-normal text-[16px]">
                {startIndexList}
              </h5>
            </span>
            {
              <span className="w-7.5 h-7.5 flex justify-center items-center   rounded-xl">
                <h5 className="font-inter font-normal text-[16px]">
                  {endIndexList}
                </h5>
              </span>
            }
            {endIndexList + 5 < servicePaymentList.length ? (
              <span className="w-7.5 h-7.5 flex justify-center items-center   rounded-xl">
                <h5 className="font-inter font-normal text-[16px]">
                  {endIndexList + 5}
                </h5>
              </span>
            ) : (
              <span className="w-7.5 h-7.5 flex justify-center items-center   rounded-xl">
                <h5 className="font-inter font-normal text-[16px]">
                  {servicePaymentList.length}
                </h5>
              </span>
            )}
          </span>
          <i
            className="fa fa-angle-right pointer"
            onClick={handleMoveToNextListIndex}
          ></i>
        </span>
      </section>
    </article>
  );
}
export default List;
