import TopBar from "../../shared/TopBar";
import TopContent from "./components/TopContent";
import RevenueGraph from "./components/RevenueGraph";
import Alert from "./components/Alert";
import RecentBookings from "./components/RecentBookings";
import { useState, useEffect } from "react";
import { getAnalyticsData } from "../analytics/api/Api";
import { AdminConfigApi } from "../../../../storage/AdminConfig";
import { getAdminProfileData } from "../Settings/api/Api";
import { SocketApi } from "../../../../storage/SocketApi";
import { getServicePaymentDataFilterByDate } from "../payment/api/Api";
function Dashboard() {
  const socketApi = SocketApi();
  const { socket } = socketApi;
  const adminConfigApi = AdminConfigApi();
  const {
    filterDateList,
    analyticsData,
    setAnalyticsData,
    setAnalyticsDataList,
    servicePayment,
    setServicePayment,
    adminProfileData,
    setAdminProfileData,
    servicePaymentList,
    projectDataInfoList
  } = adminConfigApi;
  const [isFetchRequstSent, setIsFetchRequstSent] = useState<boolean>(false);
  const [isFirstRequstSent, setIsFirstRequstSent] = useState<boolean>(false);
  const [recentBookings, setRecentBookings] = useState<
    { clientFullName: number; email: string; createdAt: string }[]
  >([]);
  //
  const [totalRevenueAmount, setTotalRevenueAmount] = useState<number>(0);
  const [newBookingCount, setNewBookingCount]= useState<number>(0);
  const [inactivePortfolioCount, setInactivePortfolioCount]= useState<number>(0);
  const [failedEmailCount, setFailedEmailCount]= useState<number>(0);
  const [pendingPaymentsCount, setPendingPaymentsCount]= useState<number>(0);
  //
  useEffect(() => {
    let totalAmount: number = 0;
    for (let i = 0; i < servicePayment.length; i++) {
      totalAmount += servicePayment[i].amount;
    }
    (() => {
      setTotalRevenueAmount(totalAmount);
    })();
  }, [servicePayment]);
  //
  function fetchServicePaymentData() {
    getServicePaymentDataFilterByDate({ dateFilterList: filterDateList })
      .then((data) => {
        console.log(data);
        setServicePayment(data.graphData);
        if (!isFirstRequstSent) {
          setIsFirstRequstSent(true);
        }
        setIsFetchRequstSent(false);
      })
      .catch((error) => {
        console.warn(`${error}`);
        if (!isFirstRequstSent) {
          setIsFirstRequstSent(true);
        }
        setIsFetchRequstSent(false);
      });
  }
  //
  function fetchAnalyticsData() {
    if (isFetchRequstSent || filterDateList.length === 0) return;
    setIsFetchRequstSent(true);
    getAnalyticsData({ dateFilterList: filterDateList })
      .then((data) => {
        setAnalyticsData(data.data);
        setAnalyticsDataList(data.graphData);
        if (!isFirstRequstSent) {
          setIsFirstRequstSent(true);
        }
        setIsFetchRequstSent(false);
      })
      .catch((error) => {
        console.warn(`${error}`);
        if (!isFirstRequstSent) {
          setIsFirstRequstSent(true);
        }
        setIsFetchRequstSent(false);
      });
    fetchServicePaymentData();
  }
  //
  useEffect(() => {
    if (analyticsData.liveVistors !== 0) {
      setIsFirstRequstSent(true);
      return;
    }
    fetchAnalyticsData();
  }, []);

  //

  //
  useEffect(() => {
    if (!adminProfileData) {
      getAdminProfileData()
        .then((res) => {
          setAdminProfileData(res.data);
        })
        .catch((err) => {
          console.warn(`${err}`);
        });
    }
  }, []);
  //
  useEffect(() => {
    if (!socket) return;
    socket.emit("admin-get-max3-recent-bookings");
    function handleRecentBookingsRes(data: {
      ok: boolean;
      message: string;
      recentBookings: {
        clientFullName: number;
        email: string;
        createdAt: string;
      }[];
    }) {
      setRecentBookings(data.recentBookings);
    }
    socket.on(
      "admin-response-get-max3-recent-bookings",
      handleRecentBookingsRes,
    );
    const getRecentBookingsAfter1Min = setInterval(
      () => {
        socket.emit("admin-get-max3-recent-bookings");
      },
      60 * 1 * 1000,
    ); // 1min
    return () => {
      clearInterval(getRecentBookingsAfter1Min);
      socket.off(
        "admin-response-get-max3-recent-bookings",
        handleRecentBookingsRes,
      );
    };
  }, []);
  //
  useEffect(()=>{
     let pendingPCount=0;
     let inactivePCount=0;
     (()=>{
       servicePaymentList.forEach((data)=>{
         if(data.paymentStatus === "Pending") pendingPCount += 1;
       });
       projectDataInfoList.forEach((data)=>{
         if(data.projectStatus != "Active") inactivePCount += 1; 
       }); 
         setPendingPaymentsCount(pendingPCount);
         setInactivePortfolioCount(inactivePCount);
     })();
  },[servicePaymentList, projectDataInfoList]); 
  return (
    <article className="w-full h-full flex flex-col gap-7 ">
      {/**top bar */}
      <TopBar
        heading={`Welcome back, ${adminProfileData ? adminProfileData.name.split(" ")[0] : "Admin"}! 👋`}
        subHeading={" Here’s what’s happening today."}
        isFirstRequstSent={isFirstRequstSent}
        fetchAnalyticsData={fetchAnalyticsData}
        setNewBookingCount={setNewBookingCount}
        setFailedEmailCount={setFailedEmailCount}
      />
      {/**Top Content */}
      <TopContent
        liveVistors={analyticsData.liveVistors}
        newUsers={analyticsData.newUsers}
        pageViewed={analyticsData.pageViewed}
        bouncedBackUsers={analyticsData.bouncedBackUsers}
        returningUsers={analyticsData.returningUsers}
        totalRevenueAmount={totalRevenueAmount}
      />
      {/**revenueGraph & alert section */}
      <article className="w-full h-[310px] flex gap-5">
        <RevenueGraph
          filterDateList={filterDateList}
          servicePaymentDataList={servicePayment}
        />
        <RecentBookings recentBookings={recentBookings} />
      </article>
      {/**end content */}
      <div className="grid grid-cols-2 w-full h-68.5 gap-6.75">
        <Alert 
          newBookingCount={newBookingCount}
          inactivePortfolioCount={inactivePortfolioCount} 
          failedEmailCount={failedEmailCount} 
          pendingPaymentsCount={pendingPaymentsCount} />
      </div>
    </article>
  );
}
export default Dashboard;
