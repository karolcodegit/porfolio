import React from 'react'

const InputField = ({ label, id, type='text', autoComplete, placeholder, name, Tag='input', value, onChange }) => (
  <div className="w-full">
    <label htmlFor={id} className="block text-sm leading-6 text-gray-900 font-normal">
      {label}
    </label>
    <div className="mt-2">
      <Tag
        id={id}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={onChange}
        className={`block w-full rounded-md border-0 py-1.5 px-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-900 sm:text-sm sm:leading-6 mb-5 ${Tag === 'textarea' ? 'h-60' : ''}`} 
        placeholder={placeholder}
      />
    </div>
  </div>
)

export default InputField