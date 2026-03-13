import {
  useContext,
  useEffect,
  useMemo,
  useState,
  type ActionDispatch,
} from "react";
import { HistoryContext } from "../contexts/HistoryContext.context";
import { type ReducerTypes } from "./RegisterdUI";
import type { StateType, Substraction, TransactionTypes } from "@/types";
export default function SubstractionMoney({
  state,
  dispatch,
}: {
  state: StateType;
  dispatch: ActionDispatch<
    [
      action: {
        type: ReducerTypes;
        payload: StateType;
      },
    ]
  >;
}) {
  const DATE = `${new Date().getFullYear()}-${new Date().getMonth() + 1}-${new Date().getDate()}`;
  const value = useContext(HistoryContext);
  const [salary, setSalary] = useState<Partial<Substraction>>();
  const [history, setHistory] = useState<Substraction[]>([]);
  const [mode, setMode] = useState<TransactionTypes>("withdraw");
  const lastActivities = useMemo<Substraction[]>(
    () =>
      JSON.parse(
        !!localStorage.getItem("activities")
          ? localStorage.getItem("activities")!.toString()
          : "{}",
      ),
    [history],
  );
  useEffect(() => {
    setHistory(lastActivities);
    value?.setValue(lastActivities);
  }, []);
  useEffect(() => {
    value?.setValue(lastActivities);
  }, [history]);

  const handelAddNewActivity = (
    data: Substraction,
    type: TransactionTypes = "withdraw",
  ) => {
    let d = [];
    if (!localStorage.getItem("activities")) {
      d.push(data);
      return localStorage.setItem("activities", JSON.stringify(d));
    }
    setHistory([...lastActivities, { ...data, type }]);
    let newD = [];
    // @ts-ignore
    newD.push(...lastActivities, { ...salary, type, date: DATE });
    localStorage.setItem("activities", JSON.stringify(newD));
  };
  const handelSubstraction = () => {
    // @ts-ignore
    if (salary?.amount < state.salary) {
      dispatch({
        type: "remove_from_salary",
        payload: { salary: state.salary - salary?.amount!, name: state.name },
      });
      handelAddNewActivity(
        {
          amount: salary?.amount!,
          reason: salary?.reason!,
          // @ts-ignore

          date: DATE,
        },
        "withdraw",
      );
      setSalary({});
    } else throw new Error("الكمية التي ادخلتها اكبر من راتبك الحالي");
  };
  const handelAddToSalary = () => {
    dispatch({
      type: "add_to_salary",
      payload: { salary: state.salary + salary?.amount!, name: state.name },
    });
    handelAddNewActivity(
      {
        amount: salary?.amount!,
        reason: "Added New Money",
        // @ts-ignore

        date: DATE,
      },
      "deposit",
    );
    setSalary({});
  };
  return (
    <>
      <section className="flex flex-col gap-2">
        <label htmlFor=""> اختر الوضع</label>
        <select
          defaultValue="withdraw"
          className="p-2 bg-[#eee] mb-2 rounded-lg"
          onChange={(e) =>
            setMode(e.target.value === "add" ? "deposit" : "withdraw")
          }
        >
          <option value="add">اضف</option>
          <option value="withdraw">اخصم</option>
        </select>
      </section>
      <div className="flex flex-col gap-1 p-2 bg-orange-100 rounded-lg">
        <label htmlFor="">
          {mode === "withdraw" ? "اخصم من المرتب" : "اضف للمرتب"}{" "}
        </label>
        <input
          className="p-2 bg-orange-200 rounded-lg"
          type="text"
          placeholder="ادخل المبلغ"
          onChange={(e) => setSalary({ ...salary, amount: +e.target.value })}
        />
        {mode === "withdraw" ? (
          <input
            className="p-2 bg-orange-200 rounded-lg"
            type="text"
            onChange={(e) => setSalary({ ...salary, reason: e.target.value })}
            placeholder="سبب الخصم"
          />
        ) : null}
        <button
          className="bg-orange-500 disabled:opacity-35 disabled:cursor-no-drop disabled:bg-orange-700 text-white p-1 rounded-lg"
          onClick={mode === "withdraw" ? handelSubstraction : handelAddToSalary}
          disabled={
            !salary?.amount! || (!salary?.reason! && mode === "withdraw")
          }
        >
          {mode === "withdraw" ? "اخصم " : "اضف"}
        </button>
      </div>
    </>
  );
}
