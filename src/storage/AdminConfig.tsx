import { useState, useEffect, createContext, useContext } from "react";
import type { AnalyticsDataType } from "../features/admin/features/analytics/api/Api";
import type { ProjectInfo } from "../features/admin/features/portfolio/api/Api";
//
export interface AdminProfile {
  image: string;
  name: string;
  about: string;
  email: string;
  __v: number;
}
export interface BookingData {
  _id: string;
  date: Date;
  time: string;
  clientFullName: string;
  email: string;
  aboutProject: string;
  status: "Pending" | "Confirmed" | "Cancelled";
  createdAt: Date;
  updatedAt: Date;
  __v: number;
}
export interface ServicePayment {
  amount: number;
  date: string;
}
export interface ServicePaymentList {
  invoiceYear: string;
  invoiceIndex: number;
  clientName: string;
  clientEmail: string;
  serviceType: string;
  paymentStatus: "Pending" | "Confirmed" | "Failed";
  amount: number;
  date: string;
  createdAt: Date;
  updatedAt: Date;
  __v: number;
  _id: string;
}
interface AdminConfigType {
  filterDateList: string[];
  setFilterDateList: React.Dispatch<React.SetStateAction<string[]>>;
  filterDateRangeText: string;
  analyticsData: AnalyticsDataType;
  setAnalyticsData: React.Dispatch<React.SetStateAction<AnalyticsDataType>>;
  analyticsDataList: AnalyticsDataType[];
  setAnalyticsDataList: React.Dispatch<
    React.SetStateAction<AnalyticsDataType[]>
  >;
  servicePayment: ServicePayment[];
  setServicePayment: React.Dispatch<React.SetStateAction<ServicePayment[]>>;
  servicePaymentList: ServicePaymentList[];
  setServicePaymentList: React.Dispatch<
    React.SetStateAction<ServicePaymentList[]>
  >;
  adminProfileData: AdminProfile | undefined;
  setAdminProfileData: React.Dispatch<
    React.SetStateAction<AdminProfile | undefined>
  >;
  bookingsDataList: BookingData[];
  setBookingsDataList: React.Dispatch<React.SetStateAction<BookingData[]>>;
  projectDataInfoList: ProjectInfo[];
  setProjectDataInfoList: React.Dispatch<React.SetStateAction<ProjectInfo[]>>;
}
const AdminConfigContextData = createContext<AdminConfigType>({
  filterDateList: [],
  setFilterDateList: () => {},
  filterDateRangeText: "",
  analyticsData: {
    _id: "",
    dateMonthYearDate: "",
    liveVistors: 0,
    newUsers: 0,
    pageViewed: 0,
    bouncedBackUsers: 0,
    returningUsers: 0,
    deviceType: {
      desktop: 0,
      mobile: 0,
      tablet: 0,
      other: 0,
      _id: "",
    },
    platformVisitedFrom: {
      facebook: 0,
      linkedIn: 0,
      youtub: 0,
      tiktok: 0,
      behance: 0,
      instagram: 0,
      twitter: 0,
      google: 0,
      pintrest: 0,
      other: 0,
      _id: "",
    },
    __v: 0,
  },
  setAnalyticsData: () => {},
  analyticsDataList: [],
  setAnalyticsDataList: () => {},
  servicePayment: [],
  setServicePayment: () => {},
  servicePaymentList: [],
  setServicePaymentList: () => {},
  adminProfileData: undefined,
  setAdminProfileData: () => {},
  bookingsDataList: [],
  setBookingsDataList: () => {},
  projectDataInfoList: [],
  setProjectDataInfoList: () => {},
});
function AdminConfigProvider({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  const [filterDateList, setFilterDateList] = useState<string[]>([
    new Date().toDateString(),
  ]);
  const [filterDateRangeText, setFilterDateRangeText] = useState<string>("");
  const [analyticsData, setAnalyticsData] = useState<AnalyticsDataType>({
    _id: "",
    dateMonthYearDate: "",
    liveVistors: 0,
    newUsers: 0,
    pageViewed: 0,
    bouncedBackUsers: 0,
    returningUsers: 0,
    deviceType: {
      desktop: 0,
      mobile: 0,
      tablet: 0,
      other: 0,
      _id: "",
    },
    platformVisitedFrom: {
      facebook: 0,
      linkedIn: 0,
      youtub: 0,
      tiktok: 0,
      behance: 0,
      instagram: 0,
      twitter: 0,
      google: 0,
      pintrest: 0,
      other: 0,
      _id: "",
    },
    __v: 0,
  });
  const [analyticsDataList, setAnalyticsDataList] = useState<
    AnalyticsDataType[]
  >([]);
  //
  const [servicePayment, setServicePayment] = useState<ServicePayment[]>([]);
  const [servicePaymentList, setServicePaymentList] = useState<
    ServicePaymentList[]
  >([]);
  //
  const [adminProfileData, setAdminProfileData] = useState<
    AdminProfile | undefined
  >(undefined);
  //
  const [bookingsDataList, setBookingsDataList] = useState<BookingData[]>([]);
  //
  const [projectDataInfoList, setProjectDataInfoList] = useState<ProjectInfo[]>(
    [],
  );
  //
  useEffect(() => {
    if (filterDateList.length > 1) {
      const startingDate = `${filterDateList[0].split(" ")[1]} ${filterDateList[0].split(" ")[2]}`;
      const endingDate = `${filterDateList[filterDateList.length - 1].split(" ")[1]} ${filterDateList[filterDateList.length - 1].split(" ")[2]}`;
      const endingYear = `${filterDateList[filterDateList.length - 1].split(" ")[3]}`;
      const filterUiText = `${startingDate} - ${endingDate}, ${endingYear}`;
      setFilterDateRangeText(filterUiText);
    } else {
      const startingDate = `${filterDateList[0].split(" ")[1]} ${filterDateList[0].split(" ")[2]}`;
      const endingDate = `${filterDateList[0].split(" ")[1]} ${filterDateList[0].split(" ")[2]}`;
      const endingYear = `${filterDateList[0].split(" ")[3]}`;
      const filterUiText = `${startingDate} - ${endingDate}, ${endingYear}`;
      setFilterDateRangeText(filterUiText);
    }
  }, [filterDateList]);
  return (
    <AdminConfigContextData.Provider
      value={{
        filterDateList,
        setFilterDateList,
        filterDateRangeText,
        analyticsData,
        setAnalyticsData,
        analyticsDataList,
        setAnalyticsDataList,
        servicePayment,
        setServicePayment,
        servicePaymentList,
        setServicePaymentList,
        adminProfileData,
        setAdminProfileData,
        bookingsDataList,
        setBookingsDataList,
        projectDataInfoList,
        setProjectDataInfoList,
      }}
    >
      {children}
    </AdminConfigContextData.Provider>
  );
}
export const AdminConfigApi = () => useContext(AdminConfigContextData);
export default AdminConfigProvider;
