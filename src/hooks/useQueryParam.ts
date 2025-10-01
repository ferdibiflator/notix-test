import {useCallback, useMemo, useState} from "react";

export default function useQueryParam(paramName: string): {paramValue: string, setParamValue: (value: string) => void} {
  const initialValue = useMemo<string>(
    () => new URLSearchParams(window.location.search).get(paramName) || "", []
  );

  const [value, setValue] = useState<string>(initialValue);

  const setParamValue = useCallback((value: string) => {
    setValue(value);

    const url = new URL(window.location.href);
    url.searchParams.set(paramName, value);

    window.history.replaceState(history.state, '', url.href);
  }, [paramName]);

  return {
    paramValue: value,
    setParamValue,
  }
}
