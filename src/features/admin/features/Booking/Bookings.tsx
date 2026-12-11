import TopBar from "../../shared/TopBar";
import SearchAndFilterBar from "./components/SearchAndFilterBar";
import List from "./components/List";
import type { BookingData } from "../../../../storage/AdminConfig";
import { useState, useEffect } from "react";
import { getBookingsData } from "./api/Api";
import { AdminConfigApi } from "../../../../storage/AdminConfig";
function Bookings() {
  const adminConfigApi = AdminConfigApi();
  const { bookingsDataList, setBookingsDataList } = adminConfigApi;
  const [bookingList, setBookingList] =
    useState<BookingData[]>(bookingsDataList);
  const [constBookingList, setConstBookingList] =
    useState<BookingData[]>(bookingsDataList);
  //
  useEffect(() => {
    if (bookingsDataList.length !== 0) return;
    getBookingsData()
      .then((res) => {
        console.log(res);
        setConstBookingList(res.bookingsList);
        setBookingList(res.bookingsList);
        setBookingsDataList(res.bookingsList);
      })
      .catch((err) => {
        console.warn(err);
      });
  }, []);
  return (
    <article className="w-full h-full  ">
      {/**Top bar*/}
      <TopBar
        heading={"Bookings"}
        subHeading={"Manage all bookings and appointments requests."}
      />
      <SearchAndFilterBar
        constBookingList={constBookingList}
        setBookingList={setBookingList}
        searchSection="bookings"
      />
      <List bookingList={bookingList} setGlobalBookingList={setBookingsDataList} setConstBookingList={setConstBookingList} setBookingList={setBookingList} />
    </article>
  );
}
export default Bookings;
