import { useState } from 'react';
export { rules } from '../utils/validators';

/**
 * Minimal form state + validation.
 * validate(values) must return an object of { field: 'message' }.
 */
export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const setValue = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
  };
  const handleChange = (e) => setValue(e.target.name, e.target.type === 'checkbox' ? e.target.checked : e.target.value);

  const check = (fields) => {
    const found = validate ? validate(values) : {};
    const clean = Object.fromEntries(Object.entries(found).filter(([k, m]) => m && (!fields || fields.includes(k))));
    setErrors(clean);
    return Object.keys(clean).length === 0;
  };

  return { values, errors, setValue, handleChange, check, setErrors, setValues };
}
