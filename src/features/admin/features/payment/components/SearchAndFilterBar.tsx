import { useEffect, useState } from "react";
import AddNewPaymentInvoice from "./AddNewPaymentInvoice";
import type { ServicePaymentList } from "../../../../../storage/AdminConfig";
function SearchAndFilterBar({
  searchSection,
  setServicePaymentList,
  constServicePaymentList,
  setConstServicePaymentList,
  setGlobalServicePaymentList,
}: {
  searchSection: string;
  setServicePaymentList: React.Dispatch<
    React.SetStateAction<ServicePaymentList[]>
  >;
  constServicePaymentList: ServicePaymentList[];
  setConstServicePaymentList: React.Dispatch<
    React.SetStateAction<ServicePaymentList[]>
  >;
  setGlobalServicePaymentList: React.Dispatch<
    React.SetStateAction<ServicePaymentList[]>
  >;
}): React.ReactElement {
  const [renderFilterBar, setRenderFilterBar] = useState<boolean>(false);
  const [renderAddNewInvoice, setRenderAddNewInvoice] =
    useState<boolean>(false);
  //
  const [searchWordsList, setSearchWordsList] = useState<string>("");
  const [filterStatus, setFilterStatus] = useState<
    "Pending" | "Confirmed" | "Failed" | "All"
  >("All");
  //
  //
  function cheackIfEnterIsClickedOnSearch(e: any) {
    const key: string = e.key;
    if (key === "Enter") {
      handleServicePaymentListFilter(filterStatus);
    }
  }
  function handleServicePaymentListFilter(
    status?: "Pending" | "Confirmed" | "Failed" | "All",
  ) {
    /*
    getProjectData({
      searchWordsList,
      filterStatus: status ? status : filterStatus,
    })
      .then((res) => {
        if (!isFirstFetch) {
          //alert(res.message);
        }
        setServicePaymentList(res.data);
        setIsFilterRequstSent(false);
      })
      .catch((error) => {
        console.warn(error);
        setIsFilterRequstSent(false);
      });
      */
    const filtedList: ServicePaymentList[] = [];
    for (let i = 0; i < constServicePaymentList.length; i++) {
      if (searchWordsList.trim().length > 0) {
        if (
          constServicePaymentList[i].invoiceYear
            .trim()
            .toLocaleLowerCase()
            .includes(searchWordsList.trim().toLocaleLowerCase()) ||
          constServicePaymentList[i].invoiceIndex
            .toString()
            .trim()
            .toLocaleLowerCase()
            .includes(searchWordsList.trim().toLocaleLowerCase()) ||
          constServicePaymentList[i].amount
            .toString()
            .trim()
            .toLocaleLowerCase()
            .includes(searchWordsList.trim().toLocaleLowerCase()) ||
          constServicePaymentList[i].clientEmail
            .trim()
            .toLocaleLowerCase()
            .includes(searchWordsList.trim().toLocaleLowerCase()) ||
          constServicePaymentList[i].clientName
            .trim()
            .toLocaleLowerCase()
            .includes(searchWordsList.trim().toLocaleLowerCase()) ||
          constServicePaymentList[i].serviceType
            .trim()
            .toLocaleLowerCase()
            .includes(searchWordsList.trim().toLocaleLowerCase()) ||
          new Date(constServicePaymentList[i].date)
            .toDateString()
            .trim()
            .toLocaleLowerCase()
            .includes(searchWordsList.trim().toLocaleLowerCase())
        ) {
          if (status === "All") {
            filtedList.push(constServicePaymentList[i]);
          } else if (constServicePaymentList[i].paymentStatus === status) {
            filtedList.push(constServicePaymentList[i]);
          }
        }
      } else {
        if (status === "All") {
          filtedList.push(constServicePaymentList[i]);
        } else if (constServicePaymentList[i].paymentStatus === status) {
          filtedList.push(constServicePaymentList[i]);
        }
      }
    }
    setServicePaymentList(filtedList);
  }
  //

  return (
    <>
      <div className="w-full mt-10  flex pt-7.5 pb-7.5 pl-2.5 pr-2.5 bg-[#FFFFFF]">
        <span className=" w-92.75 h-9.5 flex  items-center border border-gray-500 p-1 pl-3.25 pr-3.5 rounded-[30px] mr-auto">
          <i className="fa fa-search text-2xl"></i>
          <input
            className="w-full h-full pl-2"
            placeholder={`Search ${searchSection ? searchSection : "...."}...`}
            value={searchWordsList}
            onChange={(e) => setSearchWordsList(e.target.value)}
            onKeyDown={cheackIfEnterIsClickedOnSearch}
          ></input>
        </span>
        {/** */}
        <div className="w-fit h-full flex items-center gap-5.5">
          <div className="w-37.5 ">
            <button
              className="flex pointer w-37.5 gap-2 pl-2 pr-2 pt-1.5 pb-1.5 text-[#757575] justify-center items-center border border-gray-500 rounded-[30px]"
              onClick={() => setRenderFilterBar(!renderFilterBar)}
            >
              <h5 className="font-inter font-normal text-[16px]">
                {filterStatus === "All" ? "All Status" : filterStatus}
              </h5>
              <i className="fa fa-angle-down text-[18px] "></i>
            </button>
            {renderFilterBar && (
              <article className="absolute w-[150px] flex flex-col gap-[8px] z-50 h-fit pl-6.25 pr-6.25 pt-3.25 pb-3.25 rounded-[10px] bg-[#FFFFFF] mt-[0.5px] ">
                <button
                  className="pointer w-full h-[40px] border border-[#D9D9D9] text-[#757575] flex justify-center items-center rounded-[30px]"
                  onClick={() => {
                    if (filterStatus === "All") return;
                    setFilterStatus("All");
                    setRenderFilterBar(false);
                    handleServicePaymentListFilter("All");
                  }}
                >
                  <h5>All</h5>
                </button>
                <button
                  className="pointer w-full h-[40px] border border-[#D9D9D9] text-[#757575] flex justify-center items-center rounded-[30px]"
                  onClick={() => {
                    if (filterStatus === "Confirmed") return;
                    setFilterStatus("Confirmed");
                    setRenderFilterBar(false);
                    handleServicePaymentListFilter("Confirmed");
                  }}
                >
                  <h5>Confirmed</h5>
                </button>
                <button
                  className="pointer w-full h-[40px] border border-[#D9D9D9] text-[#757575] flex justify-center items-center rounded-[30px]"
                  onClick={() => {
                    if (filterStatus === "Pending") return;
                    setFilterStatus("Pending");
                    setRenderFilterBar(false);
                    handleServicePaymentListFilter("Pending");
                  }}
                >
                  <h5>Pending</h5>
                </button>
                <button
                  className="pointer w-full h-[40px] border border-[#D9D9D9] text-[#757575] flex justify-center items-center rounded-[30px]"
                  onClick={() => {
                    if (filterStatus === "Failed") return;
                    setFilterStatus("Failed");
                    setRenderFilterBar(false);
                    handleServicePaymentListFilter("Failed");
                  }}
                >
                  <h5>Failed</h5>
                </button>
              </article>
            )}
          </div>
          <button
            className="flex w-37.5 gap-2 pl-2 pointer bg-primary-green pr-2 pt-1.5 pb-1.5 text-[#FFFFFF] justify-center items-center border border-gray-500 rounded-[30px]"
            onClick={() => setRenderAddNewInvoice(!renderAddNewInvoice)}
          >
            <i className="fa fa-plus text-[18px] "></i>
            <h5 className="font-inter font-normal text-[16px]">Add New</h5>
          </button>
        </div>
      </div>
      {renderFilterBar && (
        <div
          className="w-full h-screen fixed bodyMaxSizing bg-[#41404028] top-0 left-0 right-0"
          onClick={() => setRenderFilterBar(!renderFilterBar)}
        ></div>
      )}
      {renderAddNewInvoice && (
        <div className="w-full h-screen fixed bodyMaxSizing bg-[#41404028] top-0 left-0 right-0 z-50">
          <AddNewPaymentInvoice
            setConstServicePaymentList={setConstServicePaymentList}
            setServicePaymentList={setServicePaymentList}
            closePopUp={setRenderAddNewInvoice}
            setGlobalServicePaymentList={setGlobalServicePaymentList}
          />
        </div>
      )}
    </>
  );
}
export default SearchAndFilterBar;
