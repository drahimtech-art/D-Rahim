const serverPort = import.meta.env.VITE_SERVER_PORT;
import type { BookingData } from "../../../../../storage/AdminConfig";
export function getBookingsData(): Promise<{
  ok: boolean;
  message: string;
  bookingsList: BookingData[];
}> {
  return new Promise((resolve, reject) => {
    const CLIENT_KEY = "CLIENT_KEY";
    const data = localStorage.getItem(CLIENT_KEY);
    if (!data || data === "null") reject("Access key not found");
    const key = JSON.parse(data as string);
    const requst = fetch(
      `${serverPort}/admin/access/api/requst/admin/get/all/bookings`,
      {
        method: "GET",
        credentials: "include",
        headers: {
          "X-Frontend-Key": `${key}`,
          "Content-Type": "application/json",
        },
      },
    );
    requst
      .then((res) => {
        res
          .json()
          .then((data) => {
            if (data.ok) {
              resolve(data);
            } else {
              reject(data.message);
            }
          })
          .catch((error) => {
            reject(error);
          });
      })
      .catch((error) => {
        reject(error);
      });
  });
};
export function postRequstRejectClientBooking({bookingId, reasonForRejectionIndex}: {bookingId: string, reasonForRejectionIndex: number}): Promise<{
  ok: boolean;
  message: string;
}> {
  return new Promise((resolve, reject) => {
    const CLIENT_KEY = "CLIENT_KEY";
    const data = localStorage.getItem(CLIENT_KEY);
    if (!data || data === "null") reject("Access key not found");
    const key = JSON.parse(data as string);
    const requst = fetch(
      `${serverPort}/admin/access/api/requst/reject/one/client/booking/with/id/${bookingId}`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "X-Frontend-Key": `${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({reasonForRejectionIndex})
      },
    );
    requst
      .then((res) => {
        res
          .json()
          .then((data) => {
            if (data.ok) {
              resolve(data);
            } else {
              reject(data.message);
            }
          })
          .catch((error) => {
            reject(error);
          });
      })
      .catch((error) => {
        reject(error);
      });
  });
}
//
export function postRequstRescheduleClientBooking({bookingId, reasonForRejectionIndex}: {bookingId: string, reasonForRejectionIndex: number}): Promise<{
  ok: boolean;
  message: string;
}> {
  return new Promise((resolve, reject) => {
    const CLIENT_KEY = "CLIENT_KEY";
    const data = localStorage.getItem(CLIENT_KEY);
    if (!data || data === "null") reject("Access key not found");
     const key = JSON.parse(data as string);
     const requst = fetch(
       `${serverPort}/admin/access/api/requst/reschedule/one/client/booking/with/id/${bookingId}`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "X-Frontend-Key": `${key}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({reasonForRejectionIndex})
        },
      );
      requst
        .then((res) => {
          res
            .json()
            .then((data) => {
              if (data.ok) {
                resolve(data);
              } else {
                reject(data.message);
              }
            })
            .catch((error) => {
              reject(error);
            });
        })
        .catch((error) => {
          reject(error);
        });
    });
  }
//
export function postRequstConfirmClientBooking({bookingId}: {bookingId: string}): Promise<{
  ok: boolean;
  message: string;
}> {
  return new Promise((resolve, reject) => {
    const CLIENT_KEY = "CLIENT_KEY";
    const data = localStorage.getItem(CLIENT_KEY);
    if (!data || data === "null") reject("Access key not found");
     const key = JSON.parse(data as string);
     const requst = fetch(
       `${serverPort}/admin/access/api/requst/confirm/one/client/booking/with/id/${bookingId}`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            "X-Frontend-Key": `${key}`,
            "Content-Type": "application/json",
          }
        },
      );
      requst
        .then((res) => {
          res
            .json()
            .then((data) => {
              if (data.ok) {
                resolve(data);
              } else {
                reject(data.message);
              }
            })
            .catch((error) => {
              reject(error);
            });
        })
        .catch((error) => {
          reject(error);
        });
    });
  }
