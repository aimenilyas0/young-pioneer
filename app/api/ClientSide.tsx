"use client";

import React, { useEffect, useState } from "react";
import axios, { AxiosRequestConfig, AxiosResponse } from "axios";

type ClientSideProps = {
  url: string;
  type: AxiosRequestConfig["method"];
  data?: number[] | string[] | { key: string }[];
  onSuccess?: (response: AxiosResponse) => void;
  onError?: (error: any) => void;
};

const ClientSide = ({
  url,
  type,
  data,
  onSuccess,
  onError,
}: ClientSideProps) => {
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios({
          method: type,
          url,
          data,
        });

        setLoading(false);

        if (onSuccess) {
          onSuccess(response);
        }
      } catch (error) {
        setLoading(false);

        console.error("Error fetching data:", error);

        if (onError) {
          onError(error);
        }
      }
    };

    fetchData();
  }, [url, type, data, onSuccess, onError]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return <div></div>;
};

export default ClientSide;
