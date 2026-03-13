import { useEffect, useReducer, useState } from "react";
import type { StateType } from "../types";
import History from "./History";
import HistoryContextProvider from "../contexts/HistoryContext.context";
import SubstractionMoney from "./SubstractionMoney";
export type ReducerTypes = "add_to_salary" | "remove_from_salary";
function reducer(
  state: StateType,
  action: { type: ReducerTypes; payload: StateType },
) {
  switch (action.type) {
    case "add_to_salary":
      return { ...state, salary: action.payload.salary };
    case "remove_from_salary":
      return { ...state, salary: action.payload.salary };
    default:
      return state;
  }
}
const RegisterdUI = () => {
  const [state, dispatch] = useReducer(
    reducer,
    JSON.parse(localStorage.getItem("guest")?.toString()!),
  );
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const guest = localStorage.getItem("guest");
    if (guest) {
      dispatch({
        type: "add_to_salary",
        payload: JSON.parse(guest),
      });
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem("guest", JSON.stringify(state));
    }
  }, [state, loaded]);

  if (!loaded) return null;

  return (
    <HistoryContextProvider>
      <div className="p-4">
        <button
          className="bg-red-500 p-2 px-4 text-white rounded-lg mt-2 float-end"
          onClick={() => {
            localStorage.clear();
            location.reload();
          }}
        >
          محو بياناتك
        </button>
        <div>
          اهلا
          <span className="text-red-500 font-bold text-xl mx-2 capitalize">
            {state.name}
          </span>
        </div>
        <div className="p-2 bg-[#eee] ">
          اجمالي راتبك الحالي هو {state.salary}
        </div>
        <History />
        <SubstractionMoney dispatch={dispatch} state={state} />
      </div>
    </HistoryContextProvider>
  );
};
export default RegisterdUI;
