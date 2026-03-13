"use client";

import {
  useCallback,
  useState,
  type FormEvent,
  type FormEventHandler,
} from "react";
import RegisterdUI from "./RegisterdUI";

export interface StateType {
  salary: number;
  name: string;
}
export default function Home() {
  const [isRegisterd] = useState(() => localStorage.getItem("guest"));
  if (isRegisterd)
    return (
      <>
        <RegisterdUI />
      </>
    );
  return (
    <div className="p-5">
      <Form />
    </div>
  );
}

function Form() {
  const [data, setData] = useState<StateType>({ name: "", salary: 0 });
  const handelSubmitForm: FormEventHandler<HTMLFormElement> = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      if (!parseInt(data.name) && data.salary)
        localStorage.setItem("guest", JSON.stringify(data));
      location.reload();
    },
    [data],
  );
  return (
    <form onSubmit={handelSubmitForm} className="flex flex-col gap-2">
      <input
        onChange={(e) => setData({ ...data, name: e.target.value })}
        placeholder="اسمك"
        type="text"
        name=""
        id=""
        className="border-2 p-2 rounded-lg"
      />
      <input
        onChange={(e) => setData({ ...data, salary: +e.target.value })}
        placeholder="اجمالي راتبك"
        type="text"
        name=""
        id=""
        className="border-2 p-2 rounded-lg"
      />
      <button className="bg-orange-400 p-2 text-white rounded-lg">
        اضغط للتحليل
      </button>
    </form>
  );
}
