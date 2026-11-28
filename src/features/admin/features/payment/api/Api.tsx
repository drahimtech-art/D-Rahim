import type {
  ServicePayment,
  ServicePaymentList,
} from "../../../../../storage/AdminConfig";
const serverPort = import.meta.env.VITE_SERVER_PORT;

export function getServicePaymentDataFilterByDate({
  dateFilterList,
}: {
  dateFilterList: string[];
}): Promise<{
  ok: boolean;
  message: string;
  graphData: ServicePayment[];
}> {
  return new Promise((resolve, reject) => {
    const CLIENT_KEY = "CLIENT_KEY";
    const data = localStorage.getItem(CLIENT_KEY);
    if (!data || data === "null") reject("Access key not found");
    const key = JSON.parse(data as string);
    const requst = fetch(
      `${serverPort}/admin/access/api/requst/get/filter/by/date/service/payment`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "X-Frontend-Key": `${key}`,
          "Content-type": "application/json",
        },
        body: JSON.stringify({ dateFilterList: dateFilterList }),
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
export function postUploadNewServicePaymentInvoice({
  clientName,
  clientEmail,
  serviceType,
  amount,
}: {
  clientName: string;
  clientEmail: string;
  serviceType: string;
  amount: number;
}): Promise<{
  ok: boolean;
  message: string;
  paymentInvoice: ServicePaymentList;
}> {
  return new Promise((resolve, reject) => {
    const CLIENT_KEY = "CLIENT_KEY";
    const data = localStorage.getItem(CLIENT_KEY);
    if (!data || data === "null") reject("Access key not found");
    const key = JSON.parse(data as string);
    const requst = fetch(
      `${serverPort}/admin/access/api/requst/add/new/booking/payment/invoice`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "X-Frontend-Key": `${key}`,
          "Content-type": "application/json",
        },
        body: JSON.stringify({ clientName, clientEmail, serviceType, amount }),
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
export function getAllServicePaymentDataList(): Promise<{
  ok: boolean;
  message: string;
  servicePaymentList: ServicePaymentList[];
}> {
  return new Promise((resolve, reject) => {
    const CLIENT_KEY = "CLIENT_KEY";
    const data = localStorage.getItem(CLIENT_KEY);
    if (!data || data === "null") reject("Access key not found");
    const key = JSON.parse(data as string);
    const requst = fetch(
      `${serverPort}/admin/access/api/requst/get/all/service/payment`,
      {
        method: "GET",
        credentials: "include",
        headers: {
          "X-Frontend-Key": `${key}`,
          "Content-type": "application/json",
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
}
export function postUpdateOneInvoicePaymentStatusWithId({
  status,
  invoiceId,
}: {
  status: string;
  invoiceId: string;
}): Promise<{
  ok: boolean;
  message: string;
}> {
  return new Promise((resolve, reject) => {
    const CLIENT_KEY = "CLIENT_KEY";
    const data = localStorage.getItem(CLIENT_KEY);
    if (!data || data === "null") reject("Access key not found");
    const key = JSON.parse(data as string);
    const requst = fetch(
      `${serverPort}/admin/access/api/requst/update/one/service/payment/invoice/status/${invoiceId}`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "X-Frontend-Key": `${key}`,
          "Content-type": "application/json",
        },
        body: JSON.stringify({ status }),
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
