"use client";
import React, { createContext, useState } from "react";

interface BlogPost {
  post_id: number;
  post_title: string;
  post_author: string;
  post_slug: string;
  post_date: string;
  post_categories: string | string[];
  post_thumbnail: string;
  post_permalink: string;
  post_content: string;
}

interface ContextValue {
  selectedTour: string;
  setSelectedTour: React.Dispatch<React.SetStateAction<string>>;
  selectedMonth: string;
  setSelectedMonth: React.Dispatch<React.SetStateAction<string>>;
  selectedCountry: string;
  setSelectedCountry: React.Dispatch<React.SetStateAction<string>>;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  totalBlogs: number;
  setTotalblogs: React.Dispatch<React.SetStateAction<number>>;
  blogs: BlogPost[];
  setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>>;
}

const defaultValue: ContextValue = {
  selectedTour: "",
  setSelectedTour: () => {},
  selectedMonth: "",
  setSelectedMonth: () => {},
  selectedCountry: "",
  setSelectedCountry: () => {},
  search: "",
  setSearch: () => {},
  totalBlogs: 0,
  setTotalblogs: () => {},
  blogs: [],
  setBlogs: () => {},
};

const MyContext = createContext<ContextValue>(defaultValue);

type MyProviderProps = {
  children: React.ReactNode;
};

export const MyProvider = ({ children }: MyProviderProps) => {
  const [selectedTour, setSelectedTour] = useState("all");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [totalBlogs, setTotalblogs] = useState(0);
  const [search, setSearch] = useState("");
  const [blogs, setBlogs] = useState<BlogPost[]>([
    {
      post_id: 0,
      post_title: "",
      post_author: "",
      post_slug: "",
      post_date: "",
      post_categories: "",
      post_thumbnail: "",
      post_permalink: "",
      post_content: "",
    },
  ]);

  return (
    <MyContext.Provider
      value={{
        selectedTour,
        setSelectedTour,
        selectedMonth,
        setSelectedMonth,
        selectedCountry,
        setSelectedCountry,
        totalBlogs,
        setTotalblogs,
        search,
        setSearch,
        blogs,
        setBlogs,
      }}
    >
      {children}
    </MyContext.Provider>
  );
};

export default MyContext;
