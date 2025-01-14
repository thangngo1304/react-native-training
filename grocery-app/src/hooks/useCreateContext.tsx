import {
  ReactNode,
  Reducer,
  createContext,
  useContext,
  useReducer,
  PropsWithChildren,
} from 'react';

interface IProviderProps extends PropsWithChildren {}

export const useCreateContext = <IState, IAction>(
  reducer: any,
  actions: any,
  initState: IState,
) => {
  type IContext = IState & IAction;
  const Context = createContext<IContext>({} as IContext);

  const Provider = ({ children }: IProviderProps) => {
    const [state, dispatch] = useReducer<Reducer<IState, IAction>>(
      reducer,
      initState,
    );

    // actions === {someAction : (dispatch)  => () => {}}
    const boundActions = {} as IAction;

    for (const key in actions) {
      boundActions[key] = actions[key](dispatch);
    }

    const contextValue: IContext = { ...state, ...boundActions };

    return <Context.Provider value={contextValue}>{children}</Context.Provider>;
  };

  return { useContext: () => useContext(Context), Provider };
};
