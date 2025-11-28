import React from 'react';
import Dropdown from 'react-bootstrap/Dropdown';
import '../../styles/custom-dropdown.css';

interface CustomDropdownProps {
  value: string | number;
  onChange: (value: string) => void;
  options: Array<{ value: string | number; label: string }>;
  placeholder?: string;
  className?: string;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({
  value,
  onChange,
  options,
  placeholder = 'Select an option',
  className = ''
}) => {
  const selectedOption = options.find(opt => opt.value === value);
  const displayText = selectedOption ? selectedOption.label : placeholder;

  const handleSelect = (eventKey: string | null) => {
    if (eventKey) {
      onChange(eventKey);
    }
  };

  return (
    <Dropdown 
      className={`custom-dropdown ${className}`} 
      onSelect={handleSelect}
    >
      <Dropdown.Toggle id={`dropdown-${value}`}>
        {displayText}
      </Dropdown.Toggle>

      <Dropdown.Menu>
        {options.map((option) => (
          <Dropdown.Item
            key={option.value}
            eventKey={String(option.value)}
            active={option.value === value}
          >
            {option.label}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default CustomDropdown;
