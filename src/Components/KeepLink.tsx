import type { JSX } from "react";
import { useState, useEffect } from "react";

import "../App.css";
import { FaSun, FaMoon } from "react-icons/fa";
import { FaCheck } from "react-icons/fa";
import { FaLink } from "react-icons/fa";
import { FaCopy } from "react-icons/fa";
import { FaTrash } from "react-icons/fa";

type Link = {
  id: string;
  title: string;
  url: string;
};
type Error = {
  title: boolean;
  address: boolean;
};

export default function KeepLink(): JSX.Element {
  const [links, setLinks] = useState<Link[]>([]);
  const [isDark, setIsDark] = useState<boolean>(true);
  const [linkTitle, setLinkTitle] = useState<string>("");
  const [linkAddress, setLinkAddress] = useState<string>("");
  const [errors, setErrors] = useState<Error>({
    title: false,
    address: false,
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const addNewLink = (newLink: Link): void => {
    setLinks((prevLinks) => [...prevLinks, newLink]);
  };

  const handleLinkTitle = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setLinkTitle(e.target.value);
  };

  const handleLinkAddress = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setLinkAddress(e.target.value);
  };

  const validateLink = (): boolean => {
    const urlPattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/;

    const isTitleEmpty = linkTitle.trim() === "";
    const isAddressInvalid = !urlPattern.test(linkAddress.trim());

    setErrors({
      title: isTitleEmpty,
      address: isAddressInvalid,
    });

    return !(isTitleEmpty || isAddressInvalid);
  };

  const handleAddLink = (): void => {
    const isValid: boolean = validateLink();

    if (!isValid) return;

    const newLink: Link = {
      id: crypto.randomUUID(),
      title: linkTitle.trim(),
      url: linkAddress.trim(),
    };
    addNewLink(newLink);
    setLinkTitle("");
    setLinkAddress("");
    setErrors({ title: false, address: false });
  };

  const handleDelete = (id: string): void => {
    setLinks((prevLinks) => prevLinks.filter((link) => link.id !== id));
  };

  const handleCopy = async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);

      setTimeout(() => {
        setCopiedId(null);
      }, 3000);
    } catch (error) {
      console.log("کپی کردن به کلیپ بورد با موفقیت انجام نشد", error);
    }
  };

  useEffect(() => {
    const storedLinks = localStorage.getItem("savedLinks");
    if (storedLinks) {
      setLinks(JSON.parse(storedLinks));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("savedLinks", JSON.stringify(links));
  }, [links]);

  return (
    <main
      className={`flex flex-col items-center w-full max-w-[25rem] h-[35rem] mx-auto p-6 shadow-2xl ${
        isDark ? "bg-[#1e1e1e]" : "bg-light-green"
      }`}
    >
      <div className="flex flex-row items-center justify-between w-full mb-6">
        <h1
          className={`text-xl font-bold ${
            isDark ? "text-white" : "text-very-dark-green"
          }`}
        >
          لینکاتو ذخیره کن!
        </h1>
        <button
          onClick={() => setIsDark(!isDark)}
          className="p-3 rounded-full btn hover:cursor-pointer transition duration-30 bg-azure-green"
        >
          {isDark ? (
            <FaSun className="text-white" />
          ) : (
            <FaMoon className="text-black" />
          )}
        </button>
      </div>{" "}
      <div className="flex flex-col items-start w-full gap-6">
        <div className="flex flex-col items-start w-[90%] gap-2">
          <p className={`text-sm ${isDark ? "text-white" : "text-black"}`}>
            عنوان لینک
          </p>
          <input
            className={`text-md w-[80%] h-11 rounded-lg px-2 outline-0 focus:w-full transform duration-150 caret-azure-green
    border 
    ${isDark ? "bg-[#232626] text-white" : ""}
    ${
      errors.title
        ? "border-red-500"
        : isDark
        ? "border-white"
        : "border-gray-800"
    }
  `}
            type="text"
            placeholder="گوگل"
            value={linkTitle}
            onChange={handleLinkTitle}
            id="linkTitle-input"
          />
        </div>

        <div className="flex flex-col items-start w-[90%] gap-2">
          <p className={`text-sm ${isDark ? "text-white" : "text-black"}`}>
            آدرس لینک
          </p>
          <input
            className={`text-md w-[80%] h-11 rounded-lg px-2 outline-0 focus:w-full transform duration-150 caret-azure-green
    border 
    ${isDark ? "bg-[#232626] text-white" : ""}
    ${
      errors.address
        ? "border-red-500"
        : isDark
        ? "border-white"
        : "border-gray-800"
    }
  `}
            type="text"
            placeholder="google.com"
            value={linkAddress}
            onChange={handleLinkAddress}
            id="linkAddress-input"
          />
        </div>

        <button
          className={`font-bold bg-azure-green px-5 py-1 rounded-md transform duration-150 hover:cursor-pointer active:scale-95  ${
            isDark ? "text-white" : "text-black"
          }`}
          onClick={handleAddLink}
        >
          ثبت
        </button>
      </div>
      {links.length === 0 ? (
        <div className="flex flex-col items-center justify-center w-full max-h-64 mt-12 space-y-4 opacity-60 float">
          <FaLink
            className={`w-10 h-10 ${isDark ? "text-white" : "text-black"}`}
          />
          <p
            className={`text-lg font-semibold ${
              isDark ? "text-white" : "text-black"
            }`}
          >
            هنوز هیچ لینکی اضافه نکردی!
          </p>
          <p className={`text-sm ${isDark ? "text-gray" : "text-dark-gray"}`}>
            اولین لینک رو اضافه کن تا اینجا نمایش داده بشه ✨
          </p>
        </div>
      ) : (
        <ul className="w-full mt-6 space-y-3 overflow-y-auto max-h-64 pr-1">
          {links.map((link) => (
            <li
              key={link.id}
              className={`flex justify-between items-center px-4 py-2 rounded-md fadeIn ${
                isDark ? "bg-[#1a1c1c] text-white" : "bg-[#e0f2e9] text-black"
              }`}
            >
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {link.title}
              </a>

              <div className="flex flex-row gap-5">
                <button
                  className={`transform duration-150 hover:cursor-pointer active:scale-95 text-mint-green`}
                  onClick={() => handleCopy(link.id, link.url)}
                  title="کپی"
                >
                  {copiedId === link.id ? (
                    <FaCheck className="w-4 h-4" />
                  ) : (
                    <FaCopy className="w-4 h-4" />
                  )}
                </button>

                <button
                  className={`transform duration-150 hover:cursor-pointer active:scale-95 text-red`}
                  onClick={() => handleDelete(link.id)}
                  title="حذف"
                >
                  <FaTrash className="w-4 h-4" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
