import {ChangeEvent, useCallback, useState} from "react";

interface IInputProps {
  onChange: (value: string) => void;
  defaultValue?: string;
  autofocus?: boolean;
}

export default function Input({defaultValue = "", onChange: extOnChange, autofocus}: IInputProps) {
  const [value, setValue] = useState(defaultValue);

  const onChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    extOnChange(event.target.value);
  }, [extOnChange]);

  return <input type="text" value={value} onChange={onChange} autoFocus={autofocus}/>;
};
