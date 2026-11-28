import TopBar from "../../shared/TopBar";
import SearchAndFilterBar from "./components/SearchAndFilterBar";
import List from "./components/List";
import {
  AdminConfigApi,
  type ServicePaymentList,
} from "../../../../storage/AdminConfig";
import { useEffect, useState } from "react";
import { getAllServicePaymentDataList } from "./api/Api";
function Payment(): React.ReactElement {
  const adminConfigApi = AdminConfigApi();
  const { servicePaymentList, setServicePaymentList } = adminConfigApi;
  const [constServicePaymentList, setConstServicePaymentList] =
    useState<ServicePaymentList[]>(servicePaymentList);
  const [servicePayment, setServicePayment] =
    useState<ServicePaymentList[]>(servicePaymentList);
  //
  useEffect(() => {
    if (servicePaymentList.length !== 0) return;
    getAllServicePaymentDataList()
      .then((res) => {
        console.log(res);
        setServicePaymentList(res.servicePaymentList);
        setConstServicePaymentList(res.servicePaymentList);
        setServicePayment(res.servicePaymentList);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);
  return (
    <article className="w-full h-full">
      <TopBar
        heading="Payments"
        subHeading="Track all payments and invoices."
      />
      <SearchAndFilterBar
        constServicePaymentList={constServicePaymentList}
        setServicePaymentList={setServicePayment}
        setConstServicePaymentList={setConstServicePaymentList}
        searchSection="payments"
        setGlobalServicePaymentList={setServicePaymentList}
      />
      <List
        setConstServicePaymentList={setConstServicePaymentList}
        servicePaymentList={servicePayment}
        setServicePaymentList={setServicePayment}
        setGlobalServicePaymentList={setServicePaymentList}
      />
    </article>
  );
}
export default Payment;
//
