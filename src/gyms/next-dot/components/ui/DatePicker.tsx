import React from 'react';
import ReactDatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface DatePickerProps {
  selected: Date | null;
  onChange: (date: Date | null) => void;
  placeholderText?: string;
  minDate?: Date;
  maxDate?: Date;
  className?: string;
  showYearDropdown?: boolean;
  showMonthDropdown?: boolean;
  dropdownMode?: "scroll" | "select";
  dateFormat?: string;
  yearDropdownItemNumber?: number;
  scrollableYearDropdown?: boolean;
}

const DatePicker: React.FC<DatePickerProps> = ({
  selected,
  onChange,
  placeholderText = "Select departure date...",
  minDate,
  maxDate,
  className = "",
  showYearDropdown = false,
  showMonthDropdown = false,
  dropdownMode = "scroll",
  dateFormat = "MMMM d, yyyy",
  yearDropdownItemNumber = 15,
  scrollableYearDropdown = false
}) => {
  return (
    <div className="custom-datepicker-wrapper">
      <ReactDatePicker
        selected={selected}
        onChange={onChange}
        placeholderText={placeholderText}
        minDate={minDate}
        maxDate={maxDate}
        dateFormat={dateFormat}
        className={`form-input datepicker-input ${className}`}
        calendarClassName="custom-datepicker-calendar"
        popperClassName="custom-datepicker-popper"
        showPopperArrow={false}
        fixedHeight
        showYearDropdown={showYearDropdown}
        showMonthDropdown={showMonthDropdown}
        dropdownMode={dropdownMode}
        yearDropdownItemNumber={yearDropdownItemNumber}
        scrollableYearDropdown={scrollableYearDropdown}
      />
    </div>
  );
};

export default DatePicker;