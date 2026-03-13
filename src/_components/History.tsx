import { useCallback, useContext, useState } from "react";
import type { Substraction } from "../types";
import { HistoryContext } from "../contexts/HistoryContext.context";

export default function History() {
  const value = useContext(HistoryContext);
  const [show, setShow] = useState(false);
  const handelResetLocalStorage = useCallback(() => {
    localStorage.setItem("activities", JSON.stringify([]));
    location.reload();
  }, []);

  return (
    <>
      <section className="flex items-center justify-between">
        <button
          onClick={() => setShow(!show)}
          className="bg-orange-500 text-white block px-4 rounded-lg my-3 ml-auto"
        >
          {!show ? "اعرض السجل" : "اخفاء السجل"}
        </button>
        <span>({value?.value?.length || 0}) </span>
      </section>
      {show && value?.value?.length
        ? value?.value?.map((el: Substraction) => (
            <div
              className={`p-3 ${el.type === "withdraw" ? "bg-red-100" : "bg-green-100"} mb-2 rounded-lg`}
            >
              {el.type === "withdraw" ? "سبب الخصم:" : "مبلغ مضاف: "}
              {el.reason} <br />
              المبلغ:
              <mark>{el.amount}</mark>
              <br />
              {/* @ts-ignore */}
              التاريخ: {el?.date}
            </div>
          ))
        : null}
      {show && value?.value?.length ? (
        <button
          className="bg-red-500 p-2 px-4 text-white rounded-lg"
          onClick={handelResetLocalStorage}
        >
          محو السجل
        </button>
      ) : null}
    </>
  );
}
