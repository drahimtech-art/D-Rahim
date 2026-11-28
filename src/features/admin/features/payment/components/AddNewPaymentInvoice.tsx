import closeIcon from "/images/icons/Close.png";
import loadingAnimationLogo from "/images/loadinAnimationLogo.png";
import nairaIcon from "/images/icons/naira-icon.png";
import { useState } from "react";
import { postUploadNewServicePaymentInvoice } from "../api/Api";
import type { ServicePaymentList } from "../../../../../storage/AdminConfig";
function AddNewPaymentInvoice({
  closePopUp,
  setConstServicePaymentList,
  setServicePaymentList,
  setGlobalServicePaymentList,
}: {
  closePopUp: (boolean: boolean) => void;
  setConstServicePaymentList: React.Dispatch<
    React.SetStateAction<ServicePaymentList[]>
  >;
  setServicePaymentList: React.Dispatch<
    React.SetStateAction<ServicePaymentList[]>
  >;
  setGlobalServicePaymentList: React.Dispatch<
    React.SetStateAction<ServicePaymentList[]>
  >;
}): React.ReactElement {
  const [clientName, setClientName] = useState<string>("");
  const [clientEmail, setClientEmail] = useState<string>("");
  const [serviceType, setServiceType] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  //
  const [isRequstSent, setIsRequstSent] = useState<boolean>(false);
  //
  function validateEmail(e: string) {
    if (typeof e !== "string") return false;
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(e.trim());
  }
  //
  function handlePostUploadNewPayment() {
    if (isRequstSent) return;
    const formatedAmount = Number(
      amount
        .split("")
        .filter((e) => {
          if (e !== ",") return e;
        })
        .join(""),
    );
    setIsRequstSent(true);
    if (
      clientName.length < 2 ||
      clientEmail.length < 3 ||
      serviceType.length < 3
    )
      return (
        alert("Can't create invoice one ore more filed missing"),
        setIsRequstSent(false)
      );
    if (!validateEmail(clientEmail))
      return (
        alert("Can't create invoice please enter a valide email"),
        setIsRequstSent(false)
      );
    if (!Number(formatedAmount))
      return (
        alert(
          'Can\'t create invoice amount must be a number eg 1000 with no "," in between',
        ),
        setIsRequstSent(false)
      );
    postUploadNewServicePaymentInvoice({
      clientName,
      clientEmail,
      serviceType,
      amount: Number(formatedAmount),
    })
      .then((res) => {
        console.log(res);
        alert(res.message);
        setConstServicePaymentList((prevList) => {
          return [res.paymentInvoice, ...prevList];
        });
        setServicePaymentList((prevList) => {
          return [res.paymentInvoice, ...prevList];
        });
        setGlobalServicePaymentList((prevList) => {
          return [res.paymentInvoice, ...prevList];
        });
        setIsRequstSent(false);
        closePopUp(false);
      })
      .catch((err) => {
        console.warn(err);
        alert(`${err}`);
        setIsRequstSent(false);
      });
  }
  return (
    <div className="w-full h-full flex justify-center items-center">
      <article className=" w-[90%] max-w-[1600px] max-h-[800px] h-[95%] overflow-hidden rounded-[50px] p-12.5 pb-0 bg-[#FFFFFF] ">
        <div className="w-full h-full relative overflow-y-scroll scroll-container ">
          <section className="flex items-center">
            <h5 className="font-inter font-medium text-[50.44px]">
              Add Invoice
            </h5>
            <span className="ml-auto  flex justify-center w-[70px]">
              <div className="pointer bg-white  absolute top-0 p-3.5 transition-all hover:bg-transparent  z-10 right-0">
                <button className="pointer " onClick={() => closePopUp(false)}>
                  <img className="w-[40px] h-[40px]" src={closeIcon}></img>
                </button>
              </div>
              <h5 className="font-medium text-[14px]  mt-14">Close</h5>
            </span>
          </section>
          <article className="w-full h-fit pb-10 flex gap-[75px] mt-[67px]">
            {/**image section */}
            <section className="w-[45%] flex flex-col gap-[16px]">
              <img
                className="w-[300px] h-[300px] max-w-[300px] max-h-[300px] rounded-[174px]"
                src={loadingAnimationLogo}
              ></img>
            </section>
            {/**input section */}
            <article className="w-[55%] h-fit flex flex-col gap-[20px]">
              {/**Name */}
              <section className="flex flex-col gap-1">
                <h5 className="font-inter font-medium text-[24px]">Name</h5>
                <input
                  className="w-full h-[60px] text-[#3C3C43] font-inter text-[16px] font-medium border border-[#56D566] rounded-[12px] p-2"
                  value={clientName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                    setClientName(e.target.value);
                  }}
                ></input>
              </section>
              {/**Email Address */}
              <section className="flex flex-col gap-1">
                <h5 className="font-inter font-medium text-[24px]">
                  Email Address
                </h5>
                <input
                  className="w-full h-[60px] text-[#3C3C43] font-inter text-[16px] font-medium border border-[#56D566] rounded-[12px] p-2"
                  value={clientEmail}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setClientEmail(e.target.value)
                  }
                ></input>
              </section>
              {/**Service */}
              <section className="flex flex-col gap-1">
                <h5 className="font-inter font-medium text-[24px]">Service</h5>
                <input
                  className="w-full h-[60px] text-[#3C3C43] font-inter text-[16px] font-medium border border-[#56D566] rounded-[12px] p-2"
                  value={serviceType}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setServiceType(e.target.value)
                  }
                ></input>
              </section>
              {/**Amount */}
              <section className="flex flex-col gap-1">
                <h5 className="font-inter font-medium text-[24px]">Amount</h5>
                <div className="border border-[#56D566] rounded-[12px] flex gap-2 items-center pl-2">
                  <img className="w-fit h-fit " src={nairaIcon}></img>
                  <input
                    className="w-full h-[60px] text-[#3C3C43] font-inter text-[16px] font-medium  p-2 pl-0"
                    value={amount}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      if (e.target.value.length > amount.length) {
                        const formatedAmount = Number(
                          e.target.value
                            .split("")
                            .filter((v) => {
                              if (v !== ",") return v;
                            })
                            .join(""),
                        ).toLocaleString();
                        setAmount(formatedAmount);
                      } else {
                        setAmount(e.target.value);
                      }
                    }}
                  ></input>
                </div>
              </section>
              {/**action */}
              <section className="flex mt-[10px]">
                <div className="ml-auto flex gap-[20px]">
                  <button
                    className="pointer flex w-37.5 gap-2 pl-2 bg-[#f3126149] border-button-bgGreen  pr-2 pt-1.5 pb-1.5 text-[#FFFFFF] justify-center items-center border  rounded-[30px]"
                    onClick={() => closePopUp(false)}
                  >
                    <h5 className="font-inter font-normal text-black">
                      Cancel
                    </h5>
                  </button>
                  <button
                    className="pointer flex w-37.5 gap-2 pl-2 bg-button-bgGreen border-button-bgGreen  pr-2 pt-1.5 pb-1.5 text-[#FFFFFF] justify-center items-center border  rounded-[30px]"
                    onClick={handlePostUploadNewPayment}
                    style={{
                      cursor: isRequstSent ? "not-allowed" : "pointer",
                    }}
                  >
                    <h5 className="font-inter font-normal text-[16px]">
                      Process
                    </h5>
                  </button>
                </div>
              </section>
            </article>
          </article>
        </div>
      </article>
    </div>
  );
}
export default AddNewPaymentInvoice;
