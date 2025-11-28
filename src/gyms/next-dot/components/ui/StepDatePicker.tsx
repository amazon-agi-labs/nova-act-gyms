import React, { useState, useRef } from 'react';

interface StepDatePickerProps {
  selected: Date | null;
  onChange: (date: Date | null) => void;
  placeholderText?: string;
  minDate?: Date;
  maxDate?: Date;
  className?: string;
}

type ViewMode = 'year' | 'month' | 'date';

const StepDatePicker: React.FC<StepDatePickerProps> = ({
  selected,
  onChange,
  minDate = new Date(new Date().getFullYear() - 100, 0, 1),
  maxDate = new Date()
}) => {
  const [isPickerVisible, setIsPickerVisible] = useState(!selected); // Hide if date already selected
  const [viewMode, setViewMode] = useState<ViewMode>('year');
  const [currentYear, setCurrentYear] = useState(selected?.getFullYear() || new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(selected?.getMonth() || new Date().getMonth());
  const [yearPage, setYearPage] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const minYear = minDate.getFullYear();
  const maxYear = maxDate.getFullYear();

  // No need for click outside or positioning logic since it's always visible

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const generateYears = () => {
    const yearsPerPage = 15; // 5 columns x 3 rows
    const totalYears = maxYear - minYear + 1;
    const totalPages = Math.ceil(totalYears / yearsPerPage);
    
    // Start from the most recent years (page 0 = newest years)
    const startYear = maxYear - (yearPage * yearsPerPage);
    const endYear = Math.max(minYear, startYear - yearsPerPage + 1);
    
    const years = [];
    for (let year = startYear; year >= endYear; year--) {
      years.push(year);
    }
    
    return { years, currentPage: yearPage, totalPages };
  };

  const generateMonths = () => {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return months;
  };

  const generateDates = () => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const dates = [];
    const current = new Date(startDate);

    for (let i = 0; i < 42; i++) { // 6 weeks
      dates.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }

    return dates;
  };

  const isDateDisabled = (date: Date) => {
    return date < minDate || date > maxDate;
  };

  const handleYearSelect = (year: number) => {
    setCurrentYear(year);
    setViewMode('month');
  };

  const handleYearPageChange = (direction: 'older' | 'newer') => {
    const { totalPages } = generateYears();
    if (direction === 'newer' && yearPage > 0) {
      setYearPage(yearPage - 1); // Go to newer years (lower page number)
    } else if (direction === 'older' && yearPage < totalPages - 1) {
      setYearPage(yearPage + 1); // Go to older years (higher page number)
    }
  };

  const handleMonthSelect = (monthIndex: number) => {
    setCurrentMonth(monthIndex);
    setViewMode('date');
  };

  const handleDateSelect = (date: Date) => {
    if (isDateDisabled(date)) return;
    onChange(date);
    // Hide the picker after selection and reset to year view
    setIsPickerVisible(false);
    setViewMode('year');
  };

  const handleSelectedDateClick = () => {
    setIsPickerVisible(true);
  };

  const handleBackClick = () => {
    if (viewMode === 'month') {
      setViewMode('year');
    } else if (viewMode === 'date') {
      setViewMode('month');
    }
  };

  const renderYearView = () => {
    const { years, currentPage, totalPages } = generateYears();
    const startYear = years[0];
    const endYear = years[years.length - 1];
    
    return (
      <div className="step-datepicker-content">
        <div className="step-datepicker-header">
          <div className="year-navigation">
            <button 
              className="year-nav-btn"
              onClick={() => handleYearPageChange('older')}
              disabled={currentPage === totalPages - 1}
              title="Go to older years"
            >
              ←
            </button>
            <h3>{endYear} - {startYear}</h3>
            <button 
              className="year-nav-btn"
              onClick={() => handleYearPageChange('newer')}
              disabled={currentPage === 0}
              title="Go to newer years"
            >
              →
            </button>
          </div>
        </div>
        <div className="step-datepicker-grid year-grid">
          {years.map(year => (
            <button
              key={year}
              className={`step-datepicker-item ${selected?.getFullYear() === year ? 'selected' : ''}`}
              onClick={() => handleYearSelect(year)}
            >
              {year}
            </button>
          ))}
        </div>
        <div className="year-pagination">
          <span className="page-info">
            Page {currentPage + 1} of {totalPages}
          </span>
        </div>
      </div>
    );
  };

  const renderMonthView = () => {
    const months = generateMonths();
    return (
      <div className="step-datepicker-content">
        <div className="step-datepicker-header">
          <button className="step-datepicker-back" onClick={handleBackClick}>
            ← Back
          </button>
          <h3>{currentYear}</h3>
        </div>
        <div className="step-datepicker-grid month-grid">
          {months.map((month, index) => (
            <button
              key={month}
              className={`step-datepicker-item ${selected?.getFullYear() === currentYear && selected?.getMonth() === index ? 'selected' : ''}`}
              onClick={() => handleMonthSelect(index)}
            >
              {month}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const renderDateView = () => {
    const dates = generateDates();
    const monthName = generateMonths()[currentMonth];

    return (
      <div className="step-datepicker-content">
        <div className="step-datepicker-header">
          <button className="step-datepicker-back" onClick={handleBackClick}>
            ← Back
          </button>
          <h3>{monthName} {currentYear}</h3>
        </div>
        <div className="step-datepicker-weekdays">
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
            <div key={day} className="step-datepicker-weekday">{day}</div>
          ))}
        </div>
        <div className="step-datepicker-grid date-grid">
          {dates.map((date, index) => {
            const isCurrentMonth = date.getMonth() === currentMonth;
            const isSelected = selected && 
              date.getFullYear() === selected.getFullYear() &&
              date.getMonth() === selected.getMonth() &&
              date.getDate() === selected.getDate();
            const isDisabled = isDateDisabled(date);

            return (
              <button
                key={index}
                className={`step-datepicker-item date-item ${
                  isSelected ? 'selected' : ''
                } ${!isCurrentMonth ? 'other-month' : ''} ${
                  isDisabled ? 'disabled' : ''
                }`}
                onClick={() => handleDateSelect(date)}
                disabled={isDisabled}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="step-datepicker-wrapper" ref={containerRef}>
      {/* Display selected date - clickable to reopen picker */}
      {selected && (
        <div className="selected-date-display" onClick={handleSelectedDateClick}>
          <strong>Selected: {formatDate(selected)}</strong>
          <span className="change-date-hint">Click to change</span>
        </div>
      )}
      
      {/* Show date picker when visible or no date selected */}
      {isPickerVisible && (
        <div className="step-datepicker-inline">
          {viewMode === 'year' && renderYearView()}
          {viewMode === 'month' && renderMonthView()}
          {viewMode === 'date' && renderDateView()}
        </div>
      )}
    </div>
  );
};

export default StepDatePicker;