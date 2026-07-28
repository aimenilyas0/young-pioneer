import React from "react";

interface RadioProps {
  name: string;
  id: string;
  value: string | number;
  label: string | number;
  checked: boolean;
  selectedOption: any;
  setSelectedOption: (value: any) => void;
  handleOnClick?: () => void;
}

const RadioInput = (props: RadioProps) => {
  const { name, id, label, value, handleOnClick, checked, setSelectedOption } =
    props;

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    let newValue: string | number = event.target.value;

    if (!isNaN(Number(newValue))) {
      newValue = Number(newValue);
    }

    setSelectedOption(newValue);
  };

  return (
    <div className="flex w-max cursor-pointer flex-row-reverse items-center gap-2">
      <label htmlFor={id} className="text-charcoal cursor-pointer text-sm">
        {label}
      </label>
      <input
        onClick={handleOnClick}
        name={name}
        checked={checked}
        value={value}
        id={id}
        type="radio"
        onChange={handleRadioChange}
        className="before:border-charcoal border-charcoal relative left-0 right-0 h-3.5 w-3.5 min-w-3.5 cursor-pointer appearance-none rounded-full border bg-white p-1 transition-all before:absolute before:left-1/2 before:top-1/2 before:h-2 before:w-2 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:border checked:border-primary-500 checked:before:left-1/2 checked:before:top-1/2 checked:before:h-2 checked:before:w-2 checked:before:-translate-x-1/2 checked:before:-translate-y-1/2 checked:before:border-primary-500 checked:before:bg-primary-500 checked:before:transition-all"
      />
    </div>
  );
};

export default RadioInput;
