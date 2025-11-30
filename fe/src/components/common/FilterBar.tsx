import React from 'react';
import { Input, Select, Space, Form } from 'antd';

type FilterOption = {
  label: string;
  value: string | number;
};

type BaseFilter = {
  name: string;
  placeholder?: string;
  label?: string;
};

type InputFilter = BaseFilter & {
  type: 'input';
};

type SelectFilter = BaseFilter & {
  type: 'select';
  options: FilterOption[];
};

export type FilterConfig = InputFilter | SelectFilter;

type FilterBarProps = {
  filters: FilterConfig[];
  onChange: (values: Record<string, any>) => void;
};

const FilterBar: React.FC<FilterBarProps> = ({ filters, onChange }) => {
  const [values, setValues] = React.useState<Record<string, any>>({});

  const handleChange = (name: string, value: any) => {
    const newValues = { ...values, [name]: value };
    setValues(newValues);
    onChange(newValues);
  };

  return (
    <Space style={{ marginBottom: 16 }} wrap>
      {filters.map((filter) => {
        if (filter.type === 'input') {
          return (
            <Form.Item
              key={filter.name}
              label={filter.label || ''}
              style={{ marginBottom: 0 }} // bỏ margin default của Form.Item
              layout="vertical"
            >
              <Input
                placeholder={filter.placeholder || 'Nhập...'}
                allowClear
                onChange={(e) => handleChange(filter.name, e.target.value)}
                style={{ width: 200 }}
              />
            </Form.Item>
          );
        }

        if (filter.type === 'select') {
          return (
            <Form.Item
              key={filter.name}
              label={filter.label || ''}
              style={{ marginBottom: 0 }}
              layout="vertical"
            >
              <Select
                placeholder={filter.placeholder || 'Chọn...'}
                allowClear
                options={filter.options}
                style={{ width: 200 }}
                onChange={(value) => handleChange(filter.name, value)}
              />
            </Form.Item>
          );
        }

        return null;
      })}
    </Space>
  );
};

export default FilterBar;
